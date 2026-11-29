import mongoose, { Schema, model, Document } from 'mongoose';

export interface IAdoptedChild {
    userId: string;
    adoptedAt: Date;
}

export interface IMarriage extends Document {
    guildId: string;
    partner1Id: string;
    partner2Id: string;
    marriedAt: Date;
    familyBalance: number;
    lovePoints: number;
    level: number;
    lastDateAt?: Date | null;
    homeTier: number;
    children: IAdoptedChild[];
    lastAllowanceAt?: Date | null;
    /** Неделя (понедельник UTC, YYYY-MM-DD), за которую уже забрана награда семейной цели */
    goalClaimedWeek?: string | null;
}

const adoptedChildSchema = new Schema<IAdoptedChild>({
    userId: { type: String, required: true },
    adoptedAt: { type: Date, default: Date.now }
}, { _id: false });

const marriageSchema = new Schema<IMarriage>({
    guildId: { type: String, required: true },
    partner1Id: { type: String, required: true },
    partner2Id: { type: String, required: true },
    marriedAt: { type: Date, default: Date.now },
    familyBalance: { type: Number, default: 0 },
    lovePoints: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    lastDateAt: { type: Date, default: null },
    homeTier: { type: Number, default: 0 },
    children: { type: [adoptedChildSchema], default: [] },
    lastAllowanceAt: { type: Date, default: null },
    goalClaimedWeek: { type: String, default: null }
});

marriageSchema.index({ guildId: 1, partner1Id: 1 });
marriageSchema.index({ guildId: 1, partner2Id: 1 });
marriageSchema.index({ guildId: 1, 'children.userId': 1 });

export const Marriage = (mongoose.models.Marriage as mongoose.Model<IMarriage>) || model<IMarriage>('Marriage', marriageSchema);
export default Marriage;
