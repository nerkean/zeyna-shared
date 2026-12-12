# CLAUDE.md

`zeyna-shared`: схемы mongoose для сайта «Дача Зейна» (`../dachazeyna_site`). Общая картина описана в `../CLAUDE.md`. Ответы пользователю пишутся на русском. Комментариев в коде нет и новых не оставлять (решение владельца 2026-12-12): пояснения «почему так» пишутся в CLAUDE.md и в сообщения коммитов. Исключение - служебные директивы (`@ts-ignore`, `eslint-disable`, `/*!` лицензии), без которых не работает сборка.

## Кто это использует

- **Только сайт.** Он ставит пакет из GitHub (`"zeyna-shared": "github:nerkean/zeyna-shared#main"`), каждый `dachazeyna_site/src/models/X.js` реэкспортирует модель отсюда
- **Бот (`../zeynaifinal`) пакет не подключает**: у него свои схемы в `src/database/models/*.ts`, и они главные для всего, что относится к экономике. Если обе схемы описывают одну коллекцию, поля бота переносятся сюда, а не наоборот

## Команды

```bash
npm install          # ставит зависимости и сразу собирает dist (скрипт prepare)
npm run build        # tsup src/index.ts -> dist/ (cjs + esm + .d.ts)
npx tsc --noEmit     # проверка типов
```

`dist/` коммитится: сайт ставит пакет из git и сам его не собирает (prepare при установке из GitHub может не отработать на хостинге). **После любой правки в `src/` запускать `npm run build` и коммитить `dist/` вместе с исходниками.**

## Как правка доходит до сайта

1. Правка в `src/models/*.ts` -> `npm run build` -> `npx tsc --noEmit`
2. Коммит и пуш в `main` этого репозитория (`github.com/nerkean/zeyna-shared`)
3. В `../dachazeyna_site`: `npm install github:nerkean/zeyna-shared#main` (обновится хеш в `package-lock.json`), коммит, деплой
4. Для проверки до пуша: `npm install ../zeyna-shared` в папке сайта, но не коммитить этот путь в `package.json` сайта

## Структура

```
src/index.ts              реэкспорт всех моделей и констант
src/models/*.ts           схема + интерфейс IX + export const X и export default X
src/constants/items.ts    старая копия каталога предметов (никто не импортирует, см. ниже)
src/constants/lootTables.ts  то же для сундуков
dist/                     собранный пакет (коммитится)
```

Модель в каждом файле объявляется так:

```ts
export const X = (mongoose.models.X as mongoose.Model<IX>) || model<IX>('X', xSchema);
export default X;
```

Охранная проверка `mongoose.models.X ||` нужна, чтобы повторный импорт не падал с OverwriteModelError. Новая модель: файл в `src/models/`, строка `export * from './models/X'` в `src/index.ts`, однострочный реэкспорт в `dachazeyna_site/src/models/X.js`.

## Какие модели откуда

- **Общие с ботом** (держать в синхронизации с `../zeynaifinal/src/database/models/`): `Ban`, `BattlePass`, `CustomRole`, `Deposit`, `Giveaway`, `GuildSettings`, `Marriage`, `ModActionLog`, `Mute`, `Recruitment`, `Season`, `Subscription`, `UserActivity`, `UserProfile`, `UserQuest`
- **Только сайт**: `Article` (вики), `AuditLog`, `Award*` (премия Dacha Awards), `BanAppeal`, `BssBee`, `BssValueItem`, `Notification`, `RecruitmentApplication`, `RecruitmentForm`, `StaffBlacklist`, `StaffDossier`, `SystemStatus`, `ViolationEvidence`, `WallMessage`. Бот работает с некоторыми из этих коллекций (`banappeals`, `recruitmentapplications`, `notifications`, `system_status`) напрямую через драйвер, без моделей
- **Только бот**, здесь их нет: `AdventProgress`, `CustomItem`, `ExchangeCoin`, `Lottery`, `MarketAlert`, `ServerGoal`, `VoiceSession`. Если сайту понадобится такая коллекция, сначала перенести модель сюда

## Правила синхронизации

- Mongoose молча выбрасывает из `$set` и `save()` поля, которых нет в схеме. Поэтому схема здесь должна содержать **все** поля, которые пишет сайт, и все поля бота, которые сайт читает или может перезаписать
- Схема здесь - объединение: поля бота + поля, которые пишет только сайт. В `UserProfile` это `staffRole`, `fingerprints`, `verifiedAt`, `commentStrikes`, `commentBannedUntil`, `wallClosed`, `awardBadges`, `isMuted`, `mutedUntil`, `muteReason`; в `Giveaway` это `minMessages`. При переносе свежей схемы из бота эти поля не терять
- `timestamps`, индексы и значения по умолчанию должны совпадать с ботом. Mongoose на сайте сам создаёт индексы из схемы (`autoIndex`), и лишний индекс на коллекции в 30 000+ профилей создастся в проде
- `awardBadges`: здесь массив объектов `{ categoryTitle, year, awardName, icon }` (так его рисует сайт), а в боте он объявлен как `string[]`. Бот только проверяет, что список не пустой. Если сайт начнёт выдавать награды, тип в боте надо поправить
- Вспомогательные функции и константы из файлов моделей бота (`getActiveSeasonCached`, `PERK_TEMPLATES`, `BP_CATCHUP`, `FACTION_WEEK` в `Season`) перенесены вместе со схемой, но сайт берёт числа из `game_catalog`, а не отсюда
- Проверить синхронизацию по списку полей:
  ```bash
  diff -w ../zeynaifinal/src/database/models/UserProfile.ts src/models/UserProfile.ts
  ```
  Ожидаемые отличия: поля только для сайта, export с `mongoose.models` и типизированные `new Schema<IX>`

## Подводные камни

- `src/constants/items.ts` и `lootTables.ts` устарели (сняты с бота в октябре 2026) и нигде не используются: сайт получает предметы из `game_catalog`. Не обновлять их вместо правки каталога бота
- `tsconfig.json`: `strict: false`, `moduleResolution: Bundler`. Сборка tsup, не tsc
- В peerDependencies `mongoose >= 8` (сайт на 8), в devDependencies стоит 9: API схем, которым пользуются модели, в обеих версиях одинаковый
- Сообщения коммитов в истории неинформативные (`+`, `модули`)
