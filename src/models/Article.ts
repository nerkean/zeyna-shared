import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    content: { type: String, required: true },
    attachments: [
      {
        name: String,
        path: String,
      },
    ],
    category: {
      type: String,
      required: true,
      enum: ["guides", "bees", "items", "mechanics", "server"],
    },
    icon: { type: String, default: "fas fa-book" },
    image: { type: String, default: null },
    gallery: { type: [String], default: undefined },
    previousSlugs: { type: [String], default: undefined, index: true },
    author: { type: String, default: "Команда Server" },
    views: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
    reactionsFire: { type: Number, default: 0 }, 
    reactionsHelpful: { type: Number, default: 0 },
    tags: [String],
    discordSource: {
      type: {
        channelId: String,
        threadId: { type: String, index: true },
        messageIds: [String],
        contentHash: String,
        importedHtmlHash: String,
        importedAt: Date,
        images: [{ _id: false, key: String, url: String }],
      },
      default: undefined,
    },
  },
  { timestamps: true },
);

export const Article = mongoose.models.Article || mongoose.model("Article", articleSchema);
export default Article;
