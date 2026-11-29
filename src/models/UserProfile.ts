import mongoose, { Schema, model, Document } from 'mongoose';

export interface IInventoryItem {
    itemId: string;
    amount: number;
    acquiredAt: Date;
}

export interface IWalletTransaction {
    type: 'in' | 'out';
    amount: number;
    reason: string;
    date: Date;
}

export interface IExchangeHolding {
    ticker: string;
    amount: number;
    avgBuyPrice: number;
}

export interface IDroneState {
    unlocked: boolean;
    name: string;
    activeModule: 'cargo' | 'expedition' | 'streak' | 'magnet' | 'trade';
    chargeExpiresAt: Date | null;
    /** Уже сообщили в ЛС, что заряд кончился */
    dischargeNotified?: boolean;
}

export interface IActiveExpedition {
    zoneId: string | null;
    startedAt: Date | null;
    endsAt: Date | null;
    /** Уже сообщили в ЛС, что вылазка вернулась */
    notified?: boolean;
}

export interface ISupplyContract {
    id: string;
    itemId: string;
    requiredAmount: number;
    rewardStars: number;
    rewardXP: number;
    rewardItemId?: string;
    completed: boolean;
}

/** Награда премии Dacha Awards (пишет сайт) */
export interface IAwardBadge {
    categoryTitle: string;
    year: number;
    awardName: string;
    icon: string;
}

export interface IUserProfile extends Document {
    userId: string;
    guildId: string;
    username: string;
    avatar?: string | null;
    /** Сайт: роль в команде сервера («Игрок», «Модератор», «Админ», ...), обновляется при входе по ролям Discord */
    staffRole?: string | null;
    joinedAt: Date;
    mutesIssued: number;
    isBanned: boolean;
    banReason?: string | null;
    /** Когда забанен: от этой даты через 30 дней BanDataCleanupService стирает игровые данные */
    bannedAt?: Date | null;
    /** Когда игровые данные стёрты (осталась только запись о бане и данные защиты от твинков) */
    dataWipedAt?: Date | null;
    ips: string[];
    deviceTokens: string[];
    /** Сайт: хеши отпечатков браузера (только подсказка модераторам, никого не блокируют) */
    fingerprints: string[];
    isVerified: boolean;
    verifyBonusAt?: Date | null;
    /** Сайт: когда игрок прошёл проверку */
    verifiedAt?: Date | null;
    /** Модератор нажал «Пустить» на запросе о твинке: сайт пропускает строгие проверки устройства */
    verifyOverride?: boolean;
    firstLoginAt?: Date;
    stars: number;
    inventory: IInventoryItem[];
    activeBackground?: string | null;
    activeFrame?: string | null;
    customAccentColor?: string | null;
    skipLootboxAnimation: boolean;
    xpMultiplier: number;
    xpMultiplierExpiresAt?: Date | null;
    starsMultiplier: number;
    starsMultiplierExpiresAt?: Date | null;
    luckMultiplier: number;
    luckMultiplierExpiresAt?: Date | null;
    magnetExpiresAt?: Date | null;
    antiMuteShields: number;
    lastDailyAt?: Date | null;
    dailyStreak: number;
    /** Невыбранный подарок за 30 дней /daily подряд (выбрать можно в боте или на сайте) */
    dailyMilestone?: { streak: number; stars: number } | null;
    totalMessages: number;
    totalVoiceMinutes: number;
    muteNotificationsDisabled: boolean;
    transferNotifDisabled: boolean;
    dailyNotifEnabled: boolean;
    inflationNotifDisabled: boolean;
    depositNotifDisabled: boolean;
    questNotifDisabled: boolean;
    bpNotifDisabled: boolean;
    /** Настройки уведомлений в ЛС для новых типов (ключи из NotificationService) */
    notify?: Map<string, boolean>;
    /** Тихие часы: неважные ЛС с 23:00 до 09:00 по Москве откладываются до утра */
    dmQuietHours: boolean;
    /** ЛС у игрока закрыты: до этой даты не пытаемся писать */
    dmClosedUntil?: Date | null;
    totalEarned: number;
    totalSpent: number;
    gamesPlayedToday: number;
    lastGameAt: Date | null;
    lastUpgraderDate?: Date | null;
    upgraderPlaysToday: number;
    upgraderTotalPlays: number;
    upgraderTotalProfit: number;
    reputation: number;
    lastReputationGivenAt?: Date | null;
    isWikiEditor: boolean;
    /** Сайт: награды Dacha Awards. В боте объявлено как string[], но бот только проверяет, что список не пустой */
    awardBadges: IAwardBadge[];
    /** Сайт: предупреждения за комментарии на стенах, при 3 доступ закрывается до commentBannedUntil */
    commentStrikes: number;
    commentBannedUntil?: Date | null;
    /** Сайт: игрок закрыл свою стену в профиле, другие не могут оставлять записи */
    wallClosed: boolean;
    /** Сайт: мут из админки (/admin/users, таймаут Discord). Боту не нужен: его муты в коллекции mutes */
    isMuted: boolean;
    mutedUntil?: Date | null;
    muteReason?: string;
    lastWorkAt?: Date | null;
    workShifts: number;
    lastRobAt?: Date | null;
    lastBailAt?: Date | null;
    /** Когда последний раз выдана награда за буст (не чаще BOOST_REWARD_COOLDOWN_DAYS) */
    lastBoostRewardAt?: Date | null;
    /** Подсказки при первом запуске команды, которые игрок уже видел (AfterCommandService) */
    seenHints: string[];
    lootboxPityCount: number;
    unlockedAchievements: string[];
    /** Титулы из наград сезонного пропуска (текстом, как activeTitle) */
    seasonTitles: string[];
    activeTitle?: string | null;
    patreonSince?: Date | null;
    lastPatreonRewardAt?: Date | null;
    lastShieldUsedAt?: Date | null;
    personalShopLimits: Map<string, { amountBought: number; resetAt: Date }>;
    transactions: IWalletTransaction[];
    drone: IDroneState;
    activeExpedition: IActiveExpedition;
    supplyContracts: ISupplyContract[];
    lastContractsGeneratedAt?: Date | null;
    exchangeBalance: number;
    exchangePortfolio: IExchangeHolding[];
    bio?: string | null;
    profileLayout?: 'classic' | 'bento';
}

const inventoryItemSchema = new Schema<IInventoryItem>({
    itemId: { type: String, required: true },
    amount: { type: Number, default: 1 },
    acquiredAt: { type: Date, default: Date.now }
}, { _id: false });

const transactionSchema = new Schema<IWalletTransaction>({
    type: { type: String, enum: ['in', 'out'], required: true },
    amount: { type: Number, required: true },
    reason: { type: String, required: true },
    date: { type: Date, default: Date.now }
}, { _id: false });

const exchangeHoldingSchema = new Schema<IExchangeHolding>({
    ticker: { type: String, required: true, uppercase: true },
    amount: { type: Number, default: 0 },
    avgBuyPrice: { type: Number, default: 100 }
}, { _id: false });

const supplyContractSchema = new Schema<ISupplyContract>({
    id: { type: String, required: true },
    itemId: { type: String, required: true },
    requiredAmount: { type: Number, required: true },
    rewardStars: { type: Number, required: true },
    rewardXP: { type: Number, required: true },
    rewardItemId: { type: String, required: false },
    completed: { type: Boolean, default: false }
}, { _id: false });

const userProfileSchema = new Schema<IUserProfile>({
    userId: { type: String, required: true },
    guildId: { type: String, required: true },
    username: { type: String, default: 'Игрок' },
    avatar: { type: String, default: null },
    staffRole: { type: String, default: 'Игрок' },
    joinedAt: { type: Date, default: Date.now },  
    mutesIssued: { type: Number, default: 0 },
    isBanned: { type: Boolean, default: false },
    banReason: { type: String, default: null },
    bannedAt: { type: Date, default: null },
    dataWipedAt: { type: Date, default: null },
    ips: { type: [String], default: [] },
    deviceTokens: { type: [String], default: [] },
    fingerprints: { type: [String], default: [] },
    isVerified: { type: Boolean, default: false },
    // Пишет только бот (бонус за верификацию), здесь для синхронизации схем
    verifyBonusAt: { type: Date, default: null },
    verifiedAt: { type: Date, default: null },
    verifyOverride: { type: Boolean, default: false },
    firstLoginAt: { type: Date },
    stars: { type: Number, default: 0 },
    inventory: { type: [inventoryItemSchema], default: [] },
    activeBackground: { type: String, default: null },
    activeFrame: { type: String, default: null },
    customAccentColor: { type: String, default: null },
    skipLootboxAnimation: { type: Boolean, default: false },
    xpMultiplier: { type: Number, default: 1 },
    xpMultiplierExpiresAt: { type: Date, default: null },
    starsMultiplier: { type: Number, default: 1 },
    starsMultiplierExpiresAt: { type: Date, default: null },
    luckMultiplier: { type: Number, default: 1 },
    luckMultiplierExpiresAt: { type: Date, default: null },
    magnetExpiresAt: { type: Date, default: null },
    antiMuteShields: { type: Number, default: 0 },
    lastDailyAt: { type: Date, default: null },
    dailyStreak: { type: Number, default: 0 },
    dailyMilestone: { type: new Schema({ streak: Number, stars: Number }, { _id: false }), default: undefined },
    totalMessages: { type: Number, default: 0 },
    totalVoiceMinutes: { type: Number, default: 0 },
    muteNotificationsDisabled: { type: Boolean, default: false },
    transferNotifDisabled: { type: Boolean, default: false },
    dailyNotifEnabled: { type: Boolean, default: false },
    inflationNotifDisabled: { type: Boolean, default: false },
    depositNotifDisabled: { type: Boolean, default: false },
    questNotifDisabled: { type: Boolean, default: false },
    bpNotifDisabled: { type: Boolean, default: false },
    notify: { type: Map, of: Boolean, default: {} },
    dmQuietHours: { type: Boolean, default: false },
    dmClosedUntil: { type: Date, default: null },
    totalEarned: { type: Number, default: 0 },
    totalSpent: { type: Number, default: 0 },
    gamesPlayedToday: { type: Number, default: 0 },
    lastGameAt: { type: Date, default: null },
    lastUpgraderDate: { type: Date, default: null },
    upgraderPlaysToday: { type: Number, default: 0 },
    upgraderTotalPlays: { type: Number, default: 0 },
    upgraderTotalProfit: { type: Number, default: 0 },
    reputation: { type: Number, default: 0 },
    lastReputationGivenAt: { type: Date, default: null },
    isWikiEditor: { type: Boolean, default: false },
    awardBadges: {
        type: [new Schema<IAwardBadge>({
            categoryTitle: { type: String, required: true },
            year: { type: Number, default: 2026 },
            awardName: { type: String, default: 'Золотой Веник' },
            icon: { type: String, default: 'fa-broom' }
        }, { _id: false })],
        default: []
    },
    commentStrikes: { type: Number, default: 0 },
    commentBannedUntil: { type: Date, default: null },
    wallClosed: { type: Boolean, default: false },
    isMuted: { type: Boolean, default: false },
    mutedUntil: { type: Date, default: null },
    muteReason: { type: String, default: '' },
    lastWorkAt: { type: Date, default: null },
    workShifts: { type: Number, default: 0 },
    lastRobAt: { type: Date, default: null },
    lastBailAt: { type: Date, default: null },
    lastBoostRewardAt: { type: Date, default: null },
    seenHints: { type: [String], default: [] },
    lootboxPityCount: { type: Number, default: 0 },
    unlockedAchievements: { type: [String], default: [] },
    seasonTitles: { type: [String], default: [] },
    activeTitle: { type: String, default: null },
    patreonSince: { type: Date, default: null },
    lastPatreonRewardAt: { type: Date, default: null },
    lastShieldUsedAt: { type: Date, default: null },
    personalShopLimits: {
        type: Map,
        of: new Schema({
            amountBought: { type: Number, default: 0 },
            resetAt: { type: Date, required: true }
        }, { _id: false }),
        default: {}
    },
    transactions: { type: [transactionSchema], default: [] },
    drone: {
        unlocked: { type: Boolean, default: false },
        name: { type: String, default: 'Дрон-спутник' },
        activeModule: { type: String, enum: ['cargo', 'expedition', 'streak', 'magnet', 'trade'], default: 'cargo' },
        chargeExpiresAt: { type: Date, default: null },
        dischargeNotified: { type: Boolean, default: false }
    },
    activeExpedition: {
        zoneId: { type: String, default: null },
        startedAt: { type: Date, default: null },
        endsAt: { type: Date, default: null },
        notified: { type: Boolean, default: false }
    },
    supplyContracts: { type: [supplyContractSchema], default: [] },
    lastContractsGeneratedAt: { type: Date, default: null },
    exchangeBalance: { type: Number, default: 0 },
    exchangePortfolio: { type: [exchangeHoldingSchema], default: [] },
    bio: { type: String, default: null },
    profileLayout: { type: String, enum: ['classic', 'bento'], default: 'classic' },
}, { timestamps: true });

userProfileSchema.index({ userId: 1, guildId: 1 }, { unique: true });
userProfileSchema.index({ guildId: 1, stars: -1 });
userProfileSchema.index({ guildId: 1, totalMessages: -1 });
userProfileSchema.index({ guildId: 1, totalVoiceMinutes: -1 });
userProfileSchema.index({ guildId: 1, reputation: -1 });
// Для напоминаний о вылазках и дроне: в индекс попадают только профили, где время задано
userProfileSchema.index({ 'activeExpedition.endsAt': 1 }, { partialFilterExpression: { 'activeExpedition.endsAt': { $type: 'date' } } });
userProfileSchema.index({ 'drone.chargeExpiresAt': 1 }, { partialFilterExpression: { 'drone.chargeExpiresAt': { $type: 'date' } } });

export const UserProfile = (mongoose.models.UserProfile as mongoose.Model<IUserProfile>) || model<IUserProfile>('UserProfile', userProfileSchema, 'user_profiles');
export default UserProfile;
