import mongoose, { Document, Schema } from 'mongoose';

export type QuestActionType =
    | 'messages'
    | 'voice'
    | 'daily'
    | 'shop_buy'
    | 'craft'
    | 'lootbox'
    | 'inventory_use'
    | 'casino'
    | 'work'
    | 'rob'
    | 'expedition'
    | 'lottery'
    | 'deposit'
    | 'action'
    /** Выигранная игра: выплата больше ставки */
    | 'casino_win'
    /** Звёзды, потраченные в /shop (прогресс = сумма покупки) */
    | 'shop_spend'
    /** Поднятая кому-то репутация (только +1) */
    | 'rep_give'
    /** Сделка на /exchange от 200 ⭐ */
    | 'exchange_trade';

export type QuestPeriod = 'daily' | 'weekly' | 'monthly' | 'season';
export type QuestDifficulty = 'easy' | 'medium' | 'hard';

export interface IQuest {
    id: string;
    type: QuestActionType;
    difficulty: QuestDifficulty;
    target: number;
    progress: number;
    rewardStars: number;
    rewardXP: number;
    completed: boolean;
    description: string;
    period: QuestPeriod;
}

export interface IUserQuest extends Document {
    userId: string;
    guildId: string;
    quests: IQuest[];
    lastDailyGenerated: Date;
    lastWeeklyGenerated: Date;
    lastMonthlyGenerated: Date;
    lastDailyReroll?: Date;
    /** Сколько замен сделано в день lastDailyReroll (первая бесплатная, дальше QUEST_REROLL_PRICES) */
    dailyRerollsUsed?: number;
    dailyAllBonusClaimed?: boolean;
    /** Серия дней подряд, когда закрыты все дневные задания, и последний такой день (YYYY-MM-DD, UTC) */
    dailyAllStreak?: number;
    lastDailyAllDay?: string | null;
}

const QuestSchema = new Schema<IQuest>({
    id: { type: String, required: true },
    type: { type: String, required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    target: { type: Number, required: true },
    progress: { type: Number, default: 0 },
    rewardStars: { type: Number, default: 0 },
    rewardXP: { type: Number, default: 0 },
    completed: { type: Boolean, default: false },
    description: { type: String, required: true },
    period: { type: String, enum: ['daily', 'weekly', 'monthly', 'season'], required: true }
});

const UserQuestSchema = new Schema<IUserQuest>({
    userId: { type: String, required: true },
    guildId: { type: String, required: true },
    quests: [QuestSchema],
    lastDailyGenerated: { type: Date, default: () => new Date(0) },
    lastWeeklyGenerated: { type: Date, default: () => new Date(0) },
    lastMonthlyGenerated: { type: Date, default: () => new Date(0) },
    lastDailyReroll: { type: Date, default: () => new Date(0) },
    dailyAllBonusClaimed: { type: Boolean, default: false },
    dailyRerollsUsed: { type: Number, default: 0 },
    dailyAllStreak: { type: Number, default: 0 },
    lastDailyAllDay: { type: String, default: null }
});

UserQuestSchema.index({ userId: 1, guildId: 1 }, { unique: true });

export const UserQuest = (mongoose.models.UserQuest as mongoose.Model<IUserQuest>) || mongoose.model<IUserQuest>('UserQuest', UserQuestSchema);
export default UserQuest;
