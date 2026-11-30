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
    // Доп. картинки слайдера над статьёй (админка их загружала, но без поля в схеме mongoose их выбрасывал)
    gallery: { type: [String], default: undefined },
    // Прошлые адреса статьи: с них сайт делает редирект 301, чтобы не терять поисковый трафик
    previousSlugs: { type: [String], default: undefined, index: true },
    author: { type: String, default: "Команда Server" },
    views: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
    reactionsFire: { type: Number, default: 0 }, 
    reactionsHelpful: { type: Number, default: 0 },
    tags: [String],
    // Статья импортирована из поста форума Discord (кнопка «Импорт из Discord» в /admin/wiki).
    // По threadId повторный импорт находит статью и обновляет её, а не создаёт дубль.
    // contentHash - отметка того, что пришло из Discord; importedHtmlHash - отметка HTML статьи сразу после импорта,
    // по ней видно, правили ли статью на сайте после импорта
    discordSource: {
      type: {
        channelId: String,
        threadId: { type: String, index: true },
        messageIds: [String],
        contentHash: String,
        importedHtmlHash: String,
        importedAt: Date,
        // Картинки поста уже перезалиты в ImageKit: ключ - ID вложения Discord, чтобы при обновлении не грузить заново
        images: [{ _id: false, key: String, url: String }],
      },
      default: undefined,
    },
  },
  { timestamps: true },
);

export const Article = mongoose.models.Article || mongoose.model("Article", articleSchema);
export default Article;
