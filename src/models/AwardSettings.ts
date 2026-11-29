import mongoose from "mongoose";

const awardSettingsSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  eventTitle: { type: String, default: "DACHA AWARDS 2026" },
  eventSubtitle: {
    type: String,
    default: "Ежегодная премия «Золотой Веник» — 7 дней голосования за лучших людей и события года",
  },
  votingOpen: { type: Boolean, default: true },
  minDaysOnServer: { type: Number, default: 30 },
  resultsRevealed: { type: Boolean, default: false },
  startTime: { type: Date, default: null },
  endTime: { type: Date, default: null },
  streamTime: { type: Date, default: null },
  streamUrl: { type: String, default: "https://discord.gg/bandazeyna" },
  updatedAt: { type: Date, default: Date.now },

  // Год текущей премии: номинации прошлых лет остаются в базе и видны в архиве
  year: { type: Number, default: null },
  // Этап: hidden (видят только админы), teaser (заставка с отсчётом), nominations (игроки предлагают
  // кандидатов), voting, counting (голоса закрыты), ceremony (итоги открыты). Пусто у старых документов:
  // тогда этап считается по votingOpen и resultsRevealed (dachazeyna_site/services/awardsService.js)
  stage: { type: String, enum: ["hidden", "teaser", "nominations", "voting", "counting", "ceremony"], default: undefined },
  // Этап по датам: до nominationsStart - тизер, до startTime - выдвижение, до endTime - голосование,
  // до streamTime - подсчёт, после - церемония
  autoStage: { type: Boolean, default: false },
  nominationsStart: { type: Date, default: null },
  // Принимать ли от игроков идеи новых номинаций (AwardIdea). Работает на этапах teaser и nominations
  ideasOpen: { type: Boolean, default: true },
});

export const AwardSettings = mongoose.models.AwardSettings || mongoose.model("AwardSettings", awardSettingsSchema);
export default AwardSettings;
