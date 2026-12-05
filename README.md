# Black Death City Wiki (`bdc-wiki.palanka.org`)

Searchable digital rules reference for **Black Death City** by Sam Pearson (**Playtest v1.11**), built with Docusaurus v3.

## Structure & Frequent Updates

All rules live as clean Markdown/MDX files under `docs/`:

- `docs/introduction.md` — Intro, Overview, Factions summary
- `docs/core-concepts/` — Chapter 1: Core Concepts
- `docs/battles/` — Chapter 2: Battles, Combat, Weapon Traits, Templates & Magic
- `docs/scenarios/` — Chapter 3: Scenarios 1–7 & Twist tables
- `docs/warbands/` — Chapter 4: Universal Skills & Faction folders (`guild-mercenaries/`, `verminkin/`, `death-covens/`, `blighted-cloister/`)
- `docs/campaigns/` — Chapter 5: Campaigns, Strongholds & Holdings, Aftermath, Curiosities & Relics
- `docs/changelog.md` — Version history

### Adding a New Faction
1. Create a folder `docs/warbands/<faction-slug>/` with `_category_.json`, `index.md`, `armoury.md`, `spells.md`, `skills.md`, and `scrolls.mdx`.
2. Add a row to the factions table in `docs/warbands/index.md`.
3. Update `docs/changelog.md` and push to `main` — GitHub Actions deploys automatically.

## Enabling Multi-Language (i18n)

The site is pre-configured for Docusaurus `i18n` (currently `defaultLocale: 'en'`). To enable Spanish (`es`) or another language:
1. Edit `docusaurus.config.ts`: add `'es'` to `i18n.locales`, uncomment the `es` entry in `localeConfigs`, and uncomment `{ type: 'localeDropdown', position: 'right' }` in `themeConfig.navbar.items`.
2. Generate UI translation files: `npm run write-translations -- --locale es`.
3. Place translated Markdown/MDX docs in `i18n/es/docusaurus-plugin-content-docs/current/`.

## Local Development

```bash
npm install
npm start
```
