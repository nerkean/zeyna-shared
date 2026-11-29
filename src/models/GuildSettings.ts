import mongoose, { Document, Schema } from 'mongoose';

export interface IActiveServerEvent {
    type: 'xp_boost' | 'work_boost' | null;
    multiplier: number;
    expiresAt: Date | null;
}

export interface IAiModerationSettings {
    enabled: boolean;
    mode: 'assist' | 'hybrid' | 'strict';
    sensitivity: 'low' | 'balanced' | 'high';
    antiRaidEnabled: boolean;
    flagReportEnabled: boolean;
    autoMuteDurationMinutes: number;
    ignoredChannelIds: string[];
    ignoredRoleIds: string[];
}

export interface IGuildSettings extends Document {
    guildId: string;
    prefix: string;
    muteRoleId: string | null;
    moderatorRoleIds: string[];
    supporterRoleId: string | null;
    goldplayerRoleId: string | null;
    finalbossRoleId: string | null;
    vipRoleId: string | null;
    verifyRoleId: string | null;
    /** Защита от рейдов: столько входов за минуту включает режим рейда (0 - выключено) */
    raidThreshold: number;
    /** В режиме рейда кикать аккаунты моложе стольких дней */
    raidMinAccountDays: number;
    raidModeUntil: Date | null;
    auditChannelId?: string | null;
    globalShopLimits: Map<string, { amountBought: number; resetAt: Date }>;
    activeServerEvent?: IActiveServerEvent;
    aiModeration: IAiModerationSettings;
}

const GuildSettingsSchema = new Schema<IGuildSettings>({
    guildId: { type: String, required: true, unique: true },
    prefix: { type: String, default: '!' },
    muteRoleId: { type: String, default: null },
    moderatorRoleIds: { type: [String], default: [] },
    supporterRoleId: { type: String, default: null },
    goldplayerRoleId: { type: String, default: null },
    finalbossRoleId: { type: String, default: null },
    vipRoleId: { type: String, default: null },
    verifyRoleId: { type: String, default: null },
    raidThreshold: { type: Number, default: 0 },
    raidMinAccountDays: { type: Number, default: 30 },
    raidModeUntil: { type: Date, default: null },
    auditChannelId: { type: String, default: null },
    globalShopLimits: {
        type: Map,
        of: new Schema({
            amountBought: { type: Number, default: 0 },
            resetAt: { type: Date, required: true }
        }, { _id: false }),
        default: {}
    },
    activeServerEvent: {
        type: { type: String, default: null },
        multiplier: { type: Number, default: 0 },
        expiresAt: { type: Date, default: null }
    },
    aiModeration: {
        enabled: { type: Boolean, default: false },
        mode: { type: String, enum: ['assist', 'hybrid', 'strict'], default: 'hybrid' },
        sensitivity: { type: String, enum: ['low', 'balanced', 'high'], default: 'balanced' },
        antiRaidEnabled: { type: Boolean, default: true },
        flagReportEnabled: { type: Boolean, default: true },
        autoMuteDurationMinutes: { type: Number, default: 60 },
        ignoredChannelIds: { type: [String], default: [] },
        ignoredRoleIds: { type: [String], default: [] }
    }
});

export const GuildSettings = (mongoose.models.GuildSettings as mongoose.Model<IGuildSettings>) || mongoose.model<IGuildSettings>('GuildSettings', GuildSettingsSchema);
export default GuildSettings;
