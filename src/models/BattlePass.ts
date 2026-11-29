import mongoose, { Document, Schema } from 'mongoose';

export type FactionType = 'neon' | 'quantum' | 'iron' | null;

export interface IBattlePass extends Document {
    userId: string;
    guildId: string;
    seasonId: string;
    xp: number;
    level: number;
    isPremium: boolean;
    claimedFreeLevels: number[];
    claimedPremiumLevels: number[];
    faction: FactionType;
    /** Сезонная валюта (снежинки), сгорает вместе с сезоном */
    seasonCoins: number;
    /** Сколько раз куплен каждый товар сезонной лавки (ключ - id товара) */
    seasonShopBought: Map<string, number>;
    /** Опыт, набранный за неделю weekKey (понедельник UTC), и за прошлую активную неделю - для недельных раундов фракций */
    weekKey?: string | null;
    weekXp?: number;
    prevWeekKey?: string | null;
    prevWeekXp?: number;
}

const BattlePassSchema = new Schema<IBattlePass>({
    userId: { type: String, required: true },
    guildId: { type: String, required: true },
    seasonId: { type: String, required: true },
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    isPremium: { type: Boolean, default: false },
    claimedFreeLevels: { type: [Number], default: [] },
    claimedPremiumLevels: { type: [Number], default: [] },
    faction: { type: String, enum: ['neon', 'quantum', 'iron', null], default: null },
    seasonCoins: { type: Number, default: 0 },
    seasonShopBought: { type: Map, of: Number, default: {} },
    weekKey: { type: String, default: null },
    weekXp: { type: Number, default: 0 },
    prevWeekKey: { type: String, default: null },
    prevWeekXp: { type: Number, default: 0 }
});

BattlePassSchema.index({ userId: 1, guildId: 1, seasonId: 1 }, { unique: true });

export const BattlePass = (mongoose.models.BattlePass as mongoose.Model<IBattlePass>) || mongoose.model<IBattlePass>('BattlePass', BattlePassSchema);
export default BattlePass;
