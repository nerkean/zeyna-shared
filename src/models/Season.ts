import mongoose, { Schema, model, Document } from 'mongoose';

export type FactionKey = 'neon' | 'quantum' | 'iron';

export type FactionPerkType =
    | 'shop_discount'
    | 'bp_xp_boost'
    | 'casino_cashback'
    | 'work_boost'
    | 'msg_stars_boost'
    | 'voice_stars_boost';

export interface IFactionConfig {
    name: string;
    emoji: string;
    color: number;
    description: string;
    perkType: FactionPerkType;
    perkValue: number;
}

export interface ISeasonReward {
    level: number;
    type: 'item' | 'stars' | 'title';
    amount: number;
    itemId?: string | null;
    title?: string | null;
}

export interface ISeasonShopOffer {
    id: string;
    kind: 'item' | 'stars' | 'title';
    itemId?: string | null;
    title?: string | null;
    amount: number;
    price: number;
    limit: number;
}

export interface ISeasonShop {
    enabled: boolean;
    title: string;
    emoji: string;
    forms: string[];
    offers: ISeasonShopOffer[];
}

export interface ISeason extends Document {
    seasonId: number;
    name: string;
    description: string;
    startDate: Date;
    endDate: Date;
    themeColor: string;
    isActive: boolean;
    freeRewards: ISeasonReward[];
    premiumRewards: ISeasonReward[];
    announcementChannelId: string | null;
    rewardPreset?: string;
    shop?: ISeasonShop;
    factions: {
        neon: IFactionConfig;
        quantum: IFactionConfig;
        iron: IFactionConfig;
    };
}

export const PERK_TEMPLATES: Record<FactionPerkType, string> = {
    shop_discount: '-{pct}% на все товары в /shop',
    bp_xp_boost: '+{pct}% ко всему получаемому опыту БП',
    casino_cashback: '+{pct}% кэшбек при поражении в /casino и /tower',
    work_boost: '+{pct}% к зарплате на сменах в /work',
    msg_stars_boost: '+{val} ⭐ дополнительно за сообщения в чате',
    voice_stars_boost: '+{val} ⭐ дополнительно за каждую минуту в войсе'
};

export function perkLabel(type: FactionPerkType, val: number): string {
    return (PERK_TEMPLATES[type] || type).replace('{pct}', String(Math.round(val * 100))).replace('{val}', String(val));
}

export const PERK_LABELS = Object.fromEntries(
    (Object.keys(PERK_TEMPLATES) as FactionPerkType[]).map(k => [k, (val: number) => perkLabel(k, val)])
) as Record<FactionPerkType, (val: number) => string>;

export const DEFAULT_FACTIONS: Record<FactionKey, IFactionConfig> = {
    neon: {
        name: 'Эскиз',
        emoji: '✏️',
        color: 0x9b59b6,
        description: 'Мастера быстрых зарисовок, стрит-арта и концепт-дизайна',
        perkType: 'shop_discount',
        perkValue: 0.05
    },
    quantum: {
        name: 'Палитра',
        emoji: '🎨',
        color: 0x3498db,
        description: 'Классическая живопись, идеальная работа с цветом и тенями',
        perkType: 'bp_xp_boost',
        perkValue: 0.15
    },
    iron: {
        name: 'Холст',
        emoji: '🖼️',
        color: 0xe74c3c,
        description: 'Авангард и экспрессия. Те, кто не боится испачкать руки в краске',
        perkType: 'casino_cashback',
        perkValue: 0.05
    }
};

export function getSeasonFactions(season?: any): Record<FactionKey, IFactionConfig> {
    if (!season || !season.factions) return DEFAULT_FACTIONS;
    return {
        neon: season.factions.neon?.name ? season.factions.neon : DEFAULT_FACTIONS.neon,
        quantum: season.factions.quantum?.name ? season.factions.quantum : DEFAULT_FACTIONS.quantum,
        iron: season.factions.iron?.name ? season.factions.iron : DEFAULT_FACTIONS.iron
    };
}

export const BP_CATCHUP = { fromProgress: 0.5, belowLevel: 50, bonus: 0.5 };

export function catchUpStartsAt(season: { startDate: Date; endDate: Date }): Date {
    const start = new Date(season.startDate).getTime();
    const end = new Date(season.endDate).getTime();
    return new Date(start + (end - start) * BP_CATCHUP.fromProgress);
}

export function catchUpBonus(season: { startDate: Date; endDate: Date }, level: number, now = new Date()): number {
    if (level >= BP_CATCHUP.belowLevel) return 0;
    return now >= catchUpStartsAt(season) ? BP_CATCHUP.bonus : 0;
}

export const FACTION_WEEK = {
    minXp: 500,
    stars: 1000,
    items: [{ itemId: 'silver_chest', amount: 1 }]
};

export function weekKeyUtc(d = new Date()): string {
    const day = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    const monday = day - ((new Date(day).getUTCDay() + 6) % 7) * 86_400_000;
    return new Date(monday).toISOString().slice(0, 10);
}

export const FACTION_UNDERDOG_BONUS = 0.1;

export function pickUnderdog(scores: Record<FactionKey, number>): FactionKey | null {
    const sorted = (Object.entries(scores) as [FactionKey, number][]).sort((a, b) => b[1] - a[1]);
    return sorted[2] && sorted[2][1] < sorted[1][1] ? sorted[2][0] : null;
}

export function getTotalSeasonXP(level: number, currentXp: number): number {
    const safeLevel = Math.max(1, level || 1);
    const completedLevels = Math.min(safeLevel - 1, 99);
    const levelsXp = completedLevels * 500 + 100 * ((completedLevels * (completedLevels + 1)) / 2);
    return levelsXp + (currentXp || 0);
}

const factionConfigSchema = new Schema<IFactionConfig>({
    name: { type: String, required: true },
    emoji: { type: String, default: '🚩' },
    color: { type: Number, default: 0x5865F2 },
    description: { type: String, default: '' },
    perkType: { type: String, default: 'bp_xp_boost' },
    perkValue: { type: Number, default: 0.1 }
}, { _id: false });

const seasonRewardSchema = new Schema<ISeasonReward>({
    level: { type: Number, required: true },
    type: { type: String, required: true },
    amount: { type: Number, required: true },
    itemId: { type: String, default: null },
    title: { type: String, default: null }
}, { _id: false });

const seasonShopOfferSchema = new Schema<ISeasonShopOffer>({
    id: { type: String, required: true },
    kind: { type: String, required: true },
    itemId: { type: String, default: null },
    title: { type: String, default: null },
    amount: { type: Number, default: 1 },
    price: { type: Number, required: true },
    limit: { type: Number, default: 0 }
}, { _id: false });

const seasonShopSchema = new Schema<ISeasonShop>({
    enabled: { type: Boolean, default: false },
    title: { type: String, default: 'Зимняя лавка' },
    emoji: { type: String, default: '❄️' },
    forms: { type: [String], default: () => ['снежинка', 'снежинки', 'снежинок'] },
    offers: { type: [seasonShopOfferSchema], default: [] }
}, { _id: false });

const seasonSchema = new Schema<ISeason>({
    seasonId: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    themeColor: { type: String, default: '#5865F2' },
    isActive: { type: Boolean, default: false },
    freeRewards: { type: [seasonRewardSchema], default: [] },
    premiumRewards: { type: [seasonRewardSchema], default: [] },
    announcementChannelId: { type: String, default: null },
    rewardPreset: { type: String, default: 'classic' },
    shop: { type: seasonShopSchema, default: undefined },
    factions: {
        neon: { type: factionConfigSchema, default: () => ({ ...DEFAULT_FACTIONS.neon }) },
        quantum: { type: factionConfigSchema, default: () => ({ ...DEFAULT_FACTIONS.quantum }) },
        iron: { type: factionConfigSchema, default: () => ({ ...DEFAULT_FACTIONS.iron }) }
    }
});

const ACTIVE_SEASON_TTL_MS = 60_000;
let activeSeasonCache: { value: ISeason | null; expiresAt: number } | null = null;
const invalidateActiveSeason = () => { activeSeasonCache = null; };

seasonSchema.post('save', invalidateActiveSeason);
seasonSchema.post('deleteOne', invalidateActiveSeason);
seasonSchema.post(['updateOne', 'updateMany', 'findOneAndUpdate', 'deleteMany', 'findOneAndDelete'], invalidateActiveSeason);

export const Season = (mongoose.models.Season as mongoose.Model<ISeason>) || model<ISeason>('Season', seasonSchema);

export async function getActiveSeasonCached(): Promise<ISeason | null> {
    if (activeSeasonCache && activeSeasonCache.expiresAt > Date.now()) return activeSeasonCache.value;
    const value = await Season.findOne({ isActive: true }).lean<ISeason>();
    activeSeasonCache = { value: value ?? null, expiresAt: Date.now() + ACTIVE_SEASON_TTL_MS };
    return activeSeasonCache.value;
}

export async function getSeasonRewardSources(itemId: string): Promise<string[]> {
    const seasons = await Season.find(
        { $or: [{ 'freeRewards.itemId': itemId }, { 'premiumRewards.itemId': itemId }] },
        { name: 1, isActive: 1, endDate: 1, freeRewards: 1, premiumRewards: 1 }
    ).sort({ seasonId: -1 }).limit(5).lean<ISeason[]>();

    const now = Date.now();
    const out: string[] = [];
    for (const s of seasons) {
        const status = s.isActive ? 'идёт сейчас' : (s.endDate && s.endDate.getTime() < now ? 'сезон закончился' : 'скоро');
        const tracks: [ISeasonReward[], string][] = [[s.freeRewards, 'обычная ветка'], [s.premiumRewards, 'Golden Pass']];
        for (const [rewards, label] of tracks) {
            const levels = [...new Set((rewards || []).filter(r => r.itemId === itemId).map(r => r.level))].sort((a, b) => a - b);
            if (levels.length === 0) continue;
            const shown = levels.length > 8 ? `${levels.slice(0, 6).join(', ')} и ещё ${levels.length - 6}` : levels.join(', ');
            out.push(`Сезон «${s.name}», ${label}, ${levels.length === 1 ? `${levels[0]} уровень` : `уровни ${shown}`} (${status})`);
        }
    }
    return out;
}

export default Season;
