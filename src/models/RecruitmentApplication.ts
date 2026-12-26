import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema({
    questionId: { type: String, required: true },
    questionLabel: { type: String, required: true },
    value: { type: String, required: true },
    images: { type: [String], default: undefined }
}, { _id: false });

const historySchema = new mongoose.Schema({
    status: { type: String, required: true },
    byId: { type: String, default: null },
    byName: { type: String, default: '' },
    comment: { type: String, default: '' },
    at: { type: Date, default: Date.now }
}, { _id: false });

const noteSchema = new mongoose.Schema({
    byId: { type: String, required: true },
    byName: { type: String, default: '' },
    byRole: { type: String, default: '' },
    text: { type: String, default: '' },
    vote: { type: String, enum: ['for', 'against', 'none'], default: 'none' },
    at: { type: Date, default: Date.now }
});

const recruitmentApplicationSchema = new mongoose.Schema({
    guildId: { type: String, required: true, index: true },
    formId: { type: mongoose.Schema.Types.ObjectId, ref: 'RecruitmentForm', required: true, index: true },
    formTitle: { type: String, required: true },
    targetStaffRole: { type: String, default: '' },
    isAuthenticated: { type: Boolean, default: true },
    userId: { type: String, default: null, index: true },
    username: { type: String, required: true },
    avatar: { type: String, default: null },
    discordContact: { type: String, default: '' },
    userStatsSnapshot: {
        daysOnServer: { type: Number, default: 0 },
        stars: { type: Number, default: 0 },
        totalMessages: { type: Number, default: 0 },
        totalVoiceMinutes: { type: Number, default: 0 },
        mutesIssued: { type: Number, default: 0 },
        warningsReceived: { type: Number, default: 0 }
    },
    answers: [answerSchema],
    status: {
        type: String,
        enum: ['PENDING', 'INTERVIEW', 'ACCEPTED', 'REJECTED', 'WITHDRAWN'],
        default: 'PENDING',
        index: true
    },
    reviewedBy: {
        id: { type: String, default: null },
        username: { type: String, default: null },
        role: { type: String, default: null }
    },
    reviewComment: { type: String, default: '' },
    reviewedAt: { type: Date, default: null },
    withdrawnAt: { type: Date, default: null },
    interviewAt: { type: Date, default: null },
    interviewBy: {
        id: { type: String, default: null },
        username: { type: String, default: null }
    },
    interviewRemindedAt: { type: Date, default: null },
    history: [historySchema],
    notes: [noteSchema],
    createdAt: { type: Date, default: Date.now, index: true }
});

export const RecruitmentApplication = mongoose.models.RecruitmentApplication || mongoose.model('RecruitmentApplication', recruitmentApplicationSchema);
export default RecruitmentApplication;
