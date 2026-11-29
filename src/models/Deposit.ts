import mongoose, { Schema, model, Document } from 'mongoose';

export interface IDeposit extends Document {
    depositId: string;
    userId: string;
    guildId: string;
    amount: number;
    planId: string;
    createdAt: Date;
    endTime: Date;
    /** Отправлено ли напоминание в ЛС, что вклад готов (сбрасывается при продлении) */
    maturityNotified: boolean;
    /** Застрахован «Страховым полисом»: досрочное закрытие без штрафа */
    insured: boolean;
    /** Продлён после срока: ставка +REINVEST_BONUS_PERCENT */
    reinvested: boolean;
}

const depositSchema = new Schema<IDeposit>({
    depositId: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    guildId: { type: String, required: true },
    amount: { type: Number, required: true },
    planId: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    endTime: { type: Date, required: true },
    maturityNotified: { type: Boolean, default: false },
    insured: { type: Boolean, default: false },
    reinvested: { type: Boolean, default: false }
});

// Для быстрого поиска готовых вкладов, о которых ещё не напомнили
depositSchema.index({ maturityNotified: 1, endTime: 1 });

export const Deposit = (mongoose.models.Deposit as mongoose.Model<IDeposit>) || model<IDeposit>('Deposit', depositSchema);
export default Deposit;
