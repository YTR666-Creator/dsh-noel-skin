# Changelog

All notable changes to Evergreen Noël are recorded here. The project follows [Semantic Versioning](https://semver.org/).

## [1.0.0] — 2026-12-19

### Added

- First public release of **松间初雪 · Evergreen Noël**, a Christmas skin for DeepSeek Harness `^0.3.0-rc.4`.
- **Snowlit morning** light palette and **Candlelit grove** dark palette: 146 paired semantic tokens overlaid via `ctx.theme.overrideTokens`, following DSH's Light / Dark / System preference.
- Original candlelit winter hero illustration registered in `conversation.hero.frame`, plus a star-topped holiday mark in `conversation.hero.brand.mark`.
- Plugin-owned snowfall overlay with 24 snowflakes, sparks and berries, a static scatter for `prefers-reduced-motion`, and a persistent **Snowfall** control in `sidebar.footer.action`.
- Localized composer greeting in eight languages (zh, en, ja, es, fr, de, ru, pt), hidden on narrower windows to protect the statistics row.
- Original pine-and-gold ornament icon, bilingual localized Plugin Manager metadata, a single-image detail illustration and a Chinese/English README.
- MIT License, changelog and contribution notes.

### Verified

- Installation and activation in DSH `0.3.0-rc.4`; live switching between both palettes.
- Snowfall toggle and persistence across plugin reload; disable/re-enable restores and reapplies the skin cleanly.
- Light/dark contrast audit and accessible naming of the snowfall control, refined after an independent UI/UX review.

[1.0.0]: https://github.com/YTR666-Creator/dsh-noel-skin/releases/tag/v1.0.0
