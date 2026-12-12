import mongoose, { Schema, model, Document } from 'mongoose';

export interface IDeposit extends Document {
    depositId: string;
    userId: string;
    guildId: string;
    amount: number;
    planId: string;
    createdAt: Date;
    endTime: Date;
    maturityNotified: boolean;
    insured: boolean;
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

depositSchema.index({ maturityNotified: 1, endTime: 1 });

export const Deposit = (mongoose.models.Deposit as mongoose.Model<IDeposit>) || model<IDeposit>('Deposit', depositSchema);
export default Deposit;
