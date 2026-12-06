import mongoose from "mongoose";

const nomineeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    subtitle: { type: String, default: "" },
    discordUserId: { type: String, default: "" },
    imageUrl: { type: String, default: "/assets/img/avatars/default_avatar.png" },
    // Для событий, мемов и фраз (AwardCategory.kind). name - название события или мема, у фразы сама фраза.
    // images - галерея (первая - обложка, она же копируется в imageUrl для старых мест показа),
    // link - ссылка на сообщение в Discord, author* - кто сказал фразу или сделал мем
    description: { type: String, default: "" },
    images: { type: [String], default: [] },
    link: { type: String, default: "" },
    authorName: { type: String, default: "" },
    authorUserId: { type: String, default: "" },
    // Все авторы: организаторы события, авторы мема, кто сказал фразу. userId пустой, если автор
    // не игрок сервера. author* выше - первый из списка (их читают старые места)
    authors: {
      type: [
        new mongoose.Schema(
          { userId: { type: String, default: "" }, name: { type: String, default: "" }, avatar: { type: String, default: "" } },
          { _id: false },
        ),
      ],
      default: [],
    },
  },
  { _id: false },
);

const awardCategorySchema = new mongoose.Schema({
  guildId: { type: String, required: true, index: true },
  title: { type: String, required: true },
  description: { type: String, default: "" },
  icon: { type: String, default: "fa-broom" },
  order: { type: Number, default: 0 },
  unlockDay: { type: Number, default: 1, min: 1, max: 7 },
  nominees: [nomineeSchema],
  winnerNomineeId: { type: String, default: null },
  // Год премии (AwardSettings.year). У номинаций, созданных до появления поля, проставляется при первом открытии
  year: { type: Number, default: null, index: true },
  // Когда итоги номинации открыли (на трансляции или в админке). До этого сайт не показывает
  // победителя даже на этапе церемонии. AwardSettings.resultsRevealed открывает все номинации сразу
  revealedAt: { type: Date, default: null },
  // Группа номинации: main - главные (самые важные награды года), server - придумали организаторы,
  // community - придумал игрок (идея из AwardIdea одобрена админом, автор в ideaAuthor*).
  // У старых номинаций поля нет, они считаются серверными
  group: { type: String, enum: ["main", "server", "community"], default: "server" },
  ideaAuthorUserId: { type: String, default: "" },
  ideaAuthorName: { type: String, default: "" },
  // Принимать ли кандидатов от игроков на этапе выдвижения. В главные номинации (group: main)
  // выдвигать нельзя всегда, флаг для них не читается. Для остальных решает админ
  suggestionsOpen: { type: Boolean, default: true },
  // Вид кандидатов: person - игроки, event - события (название, описание, картинки), meme - мемы
  // (картинка), quote - фразы (текст и кто сказал). От вида зависят карточка и форма выдвижения
  kind: { type: String, enum: ["person", "event", "meme", "quote"], default: "person" },
  createdAt: { type: Date, default: Date.now },
});

export const AwardCategory = mongoose.models.AwardCategory || mongoose.model("AwardCategory", awardCategorySchema);
export default AwardCategory;
