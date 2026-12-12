---
id: changelog
sidebar_position: 99
slug: /changelog
title: Changelog & Wiki Structure
---

# Changelog & Wiki Structure

This page tracks the playtest ruleset version documented in this wiki and explains how the documentation is organized for future updates to rules, scenarios, campaigns, and factions.

---

## Version History

### Playtest v1.21
- Updated the wiki to **Black Death City Playtest v1.21**.
- **Core Concepts & Magic (`core-concepts/`, `battles/`):** Removed `Unwieldy` from the Long Rifle and reduced its cost to `70s` in Core Concepts; clarified the Casting Roll wording (`d6 + caster's Willpower value`, or `2d6` when power has been drawn).
- **Scenarios (`scenarios/`):** Standardized `domination marks` to `victory marks` in Scenario III (No Quarter); updated Scenario IX (Rumours of Relics) with the v1.21 underdog rule (`+1` to run rolls in round 1) and minor text fixes.
- **Warbands (`warbands/`):** Updated `Verminkin Armoury` headings; refined `Master's Bidding` wording on Death Covens' Dreg; updated **Nachtwraiths** (House of Mercy lore, `Shade` → `Grave Wretch`, `0-1 Banshee Witch` cost `135s` and Blade `4+`, added `Halberd` to Wraith List, updated `Flail` `14s` and `Cursed Candelabra` `15s` in Wretch List, and corrected Executioner, Banshee Matriarch, Banshee Witch, and Wraith Champion keywords).

### Playtest v1.20
- Updated the wiki to **Black Death City Playtest v1.20**.
- **Chapter 3 - Scenarios (`scenarios/`):** Added **Scenario 8: The Grand Canal** and **Scenario 9: The Dead of Night**, plus updated scenario rules.
- **Chapter 4 - Warbands (`warbands/`):** Added the **Nachtwraiths** faction (`warbands/nachtwraiths/`), including faction rules, wargear, Spell Lore of the Undying, and Fighter Scrolls, alongside faction and rules balance updates.
- **Chapter 6 - Reference (`reference/`):** Added the **[Reminder Sheet](/docs/reference#black-death-city---reminder-sheet)** and **[Warband Roster](/docs/reference#printable-warband-roster-fighter-cards) / Fighter Cards** reference guide.
- **Rules & Balance Updates:** Updated core concepts, battles, weapon traits, magic, and campaign rules to reflect v1.20 revisions.

### Playtest v1.11
- Initial complete conversion of the **Black Death City Playtest v1.11** rulebook into the web wiki.
- **Introduction:** Setting, core principles, dice & measurements, and warband/model basics.
- **Chapter 1 - Core Concepts (`core-concepts/`):** Fighter profiles, actions, movement, terrain, line of sight, and core mechanics.
- **Chapter 2 - Battles (`battles/`):** Pre-battle sequence, turn structure, melee & ranged combat, weapon traits, magic & prayers, and morale.
- **Chapter 3 - Scenarios (`scenarios/`):** Scenario setup, objectives, twists, and all playable scenarios.
- **Chapter 4 - Warbands (`warbands/`):** Warband creation rules, faction rosters, Fighter Scrolls, wargear lists, and faction spell lores.
- **Chapter 5 - Campaigns (`campaigns/`):** Campaign progression, aftermath sequence, exploration, injuries, Black Rot, curiosities, and relics.

---

## How This Wiki Is Organized

The wiki source files live in `docs/` and are grouped by rulebook chapter so that future playtest revisions can be updated cleanly:

| Directory / File | Contents | How to Update |
| :--- | :--- | :--- |
| `introduction.md` | Game overview, dice conventions, and general introduction | Edit directly for core introduction changes. |
| `core-concepts/` | Core rules, stats, actions, terrain, and keywords | Each major topic has its own `.md` file ordered by `sidebar_position`. |
| `battles/` | Battle sequence, combat, weapon traits, magic, and morale | Update individual battle phase or trait files as rules are revised. |
| `scenarios/` | Scenario rules and individual scenario pages | Add new scenarios as `.md` files with the next `sidebar_position`. |
| `warbands/` | Warband rules and one subfolder or page set per faction | Add new factions by creating a new faction folder (with `_category_.json`), warband rules, and `.mdx` Fighter Scrolls using the `<FighterScroll>` component. |
| `campaigns/` | Campaign rules, aftermath, exploration, curiosities, and relics | Update campaign tables (`curiosities.md`, `relics.md`, etc.) independently without touching core rules. |
| `changelog.md` | Version history and documentation structure | Append new playtest version entries at the top of **Version History**. |

### Adding New Factions or Rules Updates

1. **New Faction:** Create a subfolder inside `docs/warbands/` with a `_category_.json` file, a faction overview/wargear page, and `.mdx` files for Fighter Scrolls importing `FighterScroll` from `@site/src/components/FighterScroll`.
2. **Rules Errata / New Playtest Version:** Update the affected `.md` or `.mdx` file in its corresponding chapter folder and record the changes under a new version heading on this page.
3. **Translations (`i18n`):** Keep `docs/` in the original English text; localized translations are managed separately through Docusaurus `i18n/`.
