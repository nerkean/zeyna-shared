import mongoose from "mongoose";

const awardIdeaSchema = new mongoose.Schema({
  guildId: { type: String, required: true, index: true },
  year: { type: Number, required: true },
  userId: { type: String, required: true },
  username: { type: String, default: "" },
  title: { type: String, required: true },
  description: { type: String, default: "" },
  supporters: { type: [String], default: [] },
  supportCount: { type: Number, default: 0 },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "AwardCategory", default: null },
  createdAt: { type: Date, default: Date.now },
});

awardIdeaSchema.index({ guildId: 1, year: 1, status: 1, supportCount: -1 });
awardIdeaSchema.index({ guildId: 1, year: 1, userId: 1 });

export const AwardIdea = mongoose.models.AwardIdea || mongoose.model("AwardIdea", awardIdeaSchema);
export default AwardIdea;
