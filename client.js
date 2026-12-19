/**
 * Evergreen Noël — a Christmas skin for DeepSeek Harness.
 *
 * Everything here is local: two semantic palettes built from the host's
 * alias tokens, a plugin-owned snow layer and original vector ornaments.
 * No session data, model requests or network resources are involved.
 */
window.__ModuleLoader__.load({
  id: '@local/noel-skin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const Fragment = React.Fragment;
    const { useSyncExternalStore } = React;
    const NS = 'noel.skin';

    /* ------------------------------------------------------------------ *
     * 1. Palette
     *
     * Light — Snowlit morning: warm snow ivory, frosted sage sidebar,
     * deep pine ink, holly-berry primary action and champagne detail.
     * Dark — Candlelit grove: midnight pine, cream snow text, candle-gold
     * primary action and mulled-wine user bubbles.
     * ------------------------------------------------------------------ */
    const LIGHT = {
      '--dsw-alias-bg-base': '#F7F3E8',
      '--dsw-alias-bg-document-preview': '#F1F5ED',
      '--dsw-alias-bg-document-selection': 'rgba(202, 154, 68, 0.30)',
      '--dsw-alias-bg-presentation-stage': '#071411',
      '--dsw-alias-label-document-preview': '#516B5E',
      '--dsw-alias-bg-layer-1': '#FFFDF7',
      '--dsw-alias-bg-layer-2': '#F0F4EC',
      '--dsw-alias-bg-layer-3': '#E7EFE5',
      '--dsw-alias-bg-mask-1': 'rgba(15, 39, 31, 0.26)',
      '--dsw-alias-bg-mask-2': 'rgba(15, 39, 31, 0.12)',
      '--dsw-alias-bg-mask-3': 'rgba(15, 39, 31, 0.46)',
      '--dsw-alias-bg-mask-photo': 'rgba(7, 20, 17, 0.90)',
      '--dsw-alias-bg-mask-drop': 'rgba(255, 253, 247, 0.76)',
      '--dsw-alias-bg-module-platform': '#EEF4EC',
      '--dsw-alias-appearance-selected-fill': '#D9EBDF',
      '--dsw-alias-appearance-selected-border': '#1C7159',
      '--dsw-alias-bg-multi-select': '#EEF4EC',
      '--dsw-alias-bg-overlay': '#F3F7F0',
      '--dsw-alias-bg-skeleton': 'rgba(28, 86, 66, 0.07)',
      '--dsw-alias-border-inverted2': 'rgba(255, 253, 247, 0)',
      '--dsw-alias-border-inverted': 'rgba(255, 253, 247, 0)',
      '--dsw-alias-border-l1': 'rgba(29, 78, 61, 0.08)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(29, 78, 61, 0.10)',
      '--dsw-alias-border-l2': 'rgba(29, 78, 61, 0.14)',
      '--dsw-alias-border-l3': 'rgba(29, 78, 61, 0.20)',
      '--dsw-alias-border-l4': 'rgba(29, 78, 61, 0.25)',
      '--dsw-alias-border-selected': '#1C7159',
      '--dsw-alias-brand-primary-invert': '#FFFDF7',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': '#1C7159',
      '--dsw-alias-brand-primary': '#1B5B47',
      '--dsw-alias-brand-text': '#153F33',
      '--dsw-alias-button-contrast-fill': '#285847',
      '--dsw-alias-button-elevated-fill': '#FFFEF9',
      '--dsw-alias-button-floating-fill': '#FFFDF7',
      '--dsw-alias-button-floating-hover': '#F1F5ED',
      '--dsw-alias-button-ghost-active-border': '#7EA393',
      '--dsw-alias-button-ghost-active-fill': '#DFEDE2',
      '--dsw-alias-button-ghost-active-hover': '#D4E7DA',
      '--dsw-alias-button-info-fill': '#B43A47',
      '--dsw-alias-button-info-hover': '#9C2E3B',
      '--dsw-alias-button-primary-dimmed': '#DCEADF',
      '--dsw-alias-button-primary-fill': '#1B5B47',
      '--dsw-alias-button-primary-hover': '#144737',
      '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(20, 58, 46, 0.42)',
      '--dsw-alias-button-tool-bar-fill': 'rgba(20, 58, 46, 0.50)',
      '--dsw-alias-button-tool-bar-hover': 'rgba(20, 58, 46, 0.62)',
      '--dsw-alias-card-fill': '#FBF8EF',
      '--dsw-alias-card-fill-hover': '#F2EFE3',
      '--dsw-alias-card-tile-fill': 'rgba(255, 253, 247, 0.55)',
      '--dsw-alias-chart-messages': '#1F7560',
      '--dsw-alias-chart-system': '#9B732F',
      '--dsw-alias-chart-tools': '#B54452',
      '--dsw-alias-hovercard-bg': '#173D32',
      '--dsw-alias-hovercard-label-primary': '#FFF9EC',
      '--dsw-alias-hovercard-label-secondary': '#D5E1D5',
      '--dsw-alias-hovercard-label-tertiary': '#9FB9A8',
      '--dsw-alias-hovercard-state-done': '#F0CC80',
      '--dsw-alias-hovercard-state-error': '#FF9A9F',
      '--dsw-alias-illustration-background': '#EEF4EC',
      '--dsw-alias-illustration-backing': '#AFC9B9',
      '--dsw-alias-illustration-detail': '#8EAE9C',
      '--dsw-alias-illustration-inset': '#E0EDE2',
      '--dsw-alias-illustration-shadow': '#D3E2D6',
      '--dsw-alias-illustration-surface': '#DDEADF',
      '--dsw-alias-interactive-bg-active': 'rgba(26, 86, 64, 0.11)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(180, 58, 71, 0.10)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(180, 58, 71, 0.08)',
      '--dsw-alias-interactive-bg-hover-solid': '#EEF4EA',
      '--dsw-alias-interactive-bg-hover': 'rgba(26, 86, 64, 0.06)',
      '--dsw-alias-json-tree-hover': 'rgba(32, 81, 64, 0.05)',
      '--dsw-alias-json-tree-icon': '#637C6E',
      '--dsw-alias-json-tree-keyword': '#17624E',
      '--dsw-alias-json-tree-number': '#93561F',
      '--dsw-alias-json-tree-property': '#8C3E50',
      '--dsw-alias-json-tree-punctuation': '#385247',
      '--dsw-alias-json-tree-string': '#914A26',
      '--dsw-alias-label-caption': '#576F63',
      '--dsw-alias-label-deep-diving': '#17624E',
      '--dsw-alias-label-deep-diving-shimmer': '#7FBBA4',
      '--dsw-alias-label-dimmed': '#D2DFD5',
      '--dsw-alias-label-on-color': '#FFFDF7',
      '--dsw-alias-label-primary-bluish': '#1D5242',
      '--dsw-alias-label-primary-dimmed': '#1B3028',
      '--dsw-alias-label-primary-foreground': '#FFFDF7',
      '--dsw-alias-label-primary-inverted': '#FFFDF7',
      '--dsw-alias-label-primary': '#1B3028',
      '--dsw-alias-label-secondary': '#405A4E',
      '--dsw-alias-label-shimmer': 'rgba(27, 48, 40, 0.30)',
      '--dsw-alias-label-tertiary': '#50695D',
      '--dsw-alias-menu-icon': '#355E50',
      '--dsw-alias-link': '#17624E',
      '--dsw-alias-markdown-citation': '#DFEBE0',
      '--dsw-alias-markdown-code-block-banner': '#EAF0E6',
      '--dsw-alias-markdown-code-block': '#F1F4EB',
      '--dsw-alias-markdown-code-segment-selected': '#FFFDF7',
      '--dsw-alias-markdown-code-segment-unselected': '#E9EFE5',
      '--dsw-alias-markdown-inline-code': '#ECF1E8',
      '--dsw-alias-markdown-placeholder': '#E4ECE2',
      '--dsw-alias-markdown-tag': '#E9F0E6',
      '--dsw-alias-scrollbar-bg-l1': '#BBCFC2',
      '--dsw-alias-scrollbar-bg-l2': '#AFC6B8',
      '--dsw-alias-scrollbar-hover-l1': '#9AB7A8',
      '--dsw-alias-scrollbar-hover-l2': '#88AA99',
      '--dsw-alias-state-business-primary': '#1C7159',
      '--dsw-alias-state-business-tertiary': '#DDEFE4',
      '--dsw-alias-code-diff-added': 'rgba(52, 147, 100, 0.09)',
      '--dsw-alias-code-diff-deleted': 'rgba(190, 62, 78, 0.08)',
      '--dsw-alias-file-diff-added-bg': '#E9F3EC',
      '--dsw-alias-file-diff-added-gutter': '#DFF0E6',
      '--dsw-alias-file-diff-added-marker': '#24845B',
      '--dsw-alias-file-diff-deleted-bg': '#FBECE9',
      '--dsw-alias-file-diff-deleted-gutter': '#F7E1DC',
      '--dsw-alias-file-diff-deleted-marker': '#BD3D49',
      '--dsw-alias-state-done-primary': '#8C6420',
      '--dsw-alias-state-error-primary': '#BD3440',
      '--dsw-alias-state-error-secondary': '#D96770',
      '--dsw-alias-state-idle-primary': '#B5C6BA',
      '--dsw-alias-state-success-primary': '#24784C',
      '--dsw-alias-state-success-secondary': '#3C9B6A',
      '--dsw-alias-state-success-tertiary': '#E1F2E7',
      '--dsw-alias-state-warn-label': '#8D5D12',
      '--dsw-alias-state-warn-primary': '#C18B2B',
      '--dsw-alias-state-warn-secondary': '#D9A84C',
      '--dsw-alias-state-warn-tertiary': '#FAEED2',
      '--dsw-alias-switch-thumb': '#FFFDF7',
      '--dsw-alias-toast-action': '#F5D68F',
      '--dsw-alias-toast-bg': '#173D32',
      '--dsw-alias-toast-label': '#FFFBF2',
      '--dsw-alias-tooltip-bg': '#173D32',
      '--dsw-alias-tooltip-label': '#FFFBF2',
      '--dsw-alias-trajectory-accent': '#B18434',
      '--dsw-specific-bubble-highlight': '#F3D3C8',
      '--dsw-specific-bubble': '#FBEAE2',
      '--dsw-specific-file-upload-track': 'rgba(32, 80, 64, 0.10)',
      '--dsw-specific-guide-hero': '#DDE9D8',
      '--dsw-specific-sidebar-right-flash': '#1C7159',
      '--dsw-specific-input-major': '#FFFEFB',
      '--dsw-specific-login-input': '#F3F6EE',
      '--dsw-specific-menu': 'rgba(255, 253, 246, 0.82)',
      '--dsw-specific-selector': '#ECF3EA',
      '--dsw-specific-sidebar-fill': '#EAF1E8',
      '--dsw-specific-sidebar-nav-item-active-accent': '#DDECE1',
      '--dsw-specific-sidebar-nav-item-active': '#DDE9DF',
      '--dsw-specific-tip': '#E3EDE3',
      '--dsw-menu-surface-fill': 'rgba(255, 253, 246, 0.82)',
      '--dsw-alias-menu-group-header-fill': 'rgba(247, 246, 238, 0.96)',
    };

    const DARK = {
      '--dsw-alias-bg-base': '#0C1D19',
      '--dsw-alias-bg-document-preview': '#0A1915',
      '--dsw-alias-bg-document-selection': 'rgba(233, 199, 124, 0.34)',
      '--dsw-alias-bg-presentation-stage': '#020907',
      '--dsw-alias-label-document-preview': '#B5CBBE',
      '--dsw-alias-bg-layer-1': '#11271F',
      '--dsw-alias-bg-layer-2': '#163128',
      '--dsw-alias-bg-layer-3': '#1B3A30',
      '--dsw-alias-bg-mask-1': 'rgba(3, 12, 9, 0.58)',
      '--dsw-alias-bg-mask-2': 'rgba(3, 12, 9, 0.20)',
      '--dsw-alias-bg-mask-3': 'rgba(3, 12, 9, 0.55)',
      '--dsw-alias-bg-mask-photo': 'rgba(2, 10, 8, 0.93)',
      '--dsw-alias-bg-mask-drop': 'rgba(10, 26, 21, 0.76)',
      '--dsw-alias-bg-module-platform': '#142C24',
      '--dsw-alias-appearance-selected-fill': '#294D3E',
      '--dsw-alias-appearance-selected-border': '#E9C77C',
      '--dsw-alias-bg-multi-select': '#1A392F',
      '--dsw-alias-bg-overlay': '#1A382F',
      '--dsw-alias-bg-skeleton': 'rgba(243, 235, 206, 0.07)',
      '--dsw-alias-border-inverted2': 'rgba(255, 248, 226, 0.09)',
      '--dsw-alias-border-inverted': 'rgba(255, 248, 226, 0.07)',
      '--dsw-alias-border-l1': 'rgba(231, 240, 220, 0.075)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(231, 240, 220, 0.065)',
      '--dsw-alias-border-l2': 'rgba(231, 240, 220, 0.13)',
      '--dsw-alias-border-l3': 'rgba(231, 240, 220, 0.19)',
      '--dsw-alias-border-l4': 'rgba(231, 240, 220, 0.25)',
      '--dsw-alias-border-selected': '#D8B96F',
      '--dsw-alias-brand-primary-invert': '#203D32',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': '#E9C77C',
      '--dsw-alias-brand-primary': '#E9C77C',
      '--dsw-alias-brand-text': '#F5E8C8',
      '--dsw-alias-button-contrast-fill': '#EDE4CA',
      '--dsw-alias-button-elevated-fill': '#19392F',
      '--dsw-alias-button-floating-fill': '#1B3C32',
      '--dsw-alias-button-floating-hover': '#244A3D',
      '--dsw-alias-button-ghost-active-border': '#507263',
      '--dsw-alias-button-ghost-active-fill': '#22483A',
      '--dsw-alias-button-ghost-active-hover': '#2B5445',
      '--dsw-alias-button-info-fill': '#E9C77C',
      '--dsw-alias-button-info-hover': '#F5D999',
      '--dsw-alias-button-primary-dimmed': '#3C3528',
      '--dsw-alias-button-primary-fill': '#E9C77C',
      '--dsw-alias-button-primary-hover': '#F5D999',
      '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(6, 18, 14, 0.46)',
      '--dsw-alias-button-tool-bar-fill': 'rgba(11, 31, 25, 0.62)',
      '--dsw-alias-button-tool-bar-hover': 'rgba(16, 41, 33, 0.72)',
      '--dsw-alias-card-fill': '#143128',
      '--dsw-alias-card-fill-hover': '#1B3E32',
      '--dsw-alias-card-tile-fill': 'rgba(245, 230, 193, 0.055)',
      '--dsw-alias-chart-messages': '#75D1AB',
      '--dsw-alias-chart-system': '#A9BEB0',
      '--dsw-alias-chart-tools': '#E9949E',
      '--dsw-alias-hovercard-bg': '#1A4438',
      '--dsw-alias-hovercard-label-primary': '#FFF9EC',
      '--dsw-alias-hovercard-label-secondary': '#D5E1D5',
      '--dsw-alias-hovercard-label-tertiary': '#9FB9A8',
      '--dsw-alias-hovercard-state-done': '#F0CC80',
      '--dsw-alias-hovercard-state-error': '#FF9A9F',
      '--dsw-alias-illustration-background': '#112A21',
      '--dsw-alias-illustration-backing': '#254C3D',
      '--dsw-alias-illustration-detail': '#5B8170',
      '--dsw-alias-illustration-inset': '#1A392F',
      '--dsw-alias-illustration-shadow': '#1B3A30',
      '--dsw-alias-illustration-surface': '#214437',
      '--dsw-alias-interactive-bg-active': 'rgba(245, 231, 195, 0.13)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(233, 199, 124, 0.16)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(255, 146, 146, 0.13)',
      '--dsw-alias-interactive-bg-hover-solid': '#1B3D31',
      '--dsw-alias-interactive-bg-hover': 'rgba(243, 231, 197, 0.07)',
      '--dsw-alias-json-tree-hover': 'rgba(246, 233, 197, 0.06)',
      '--dsw-alias-json-tree-icon': '#94AC9D',
      '--dsw-alias-json-tree-keyword': '#74D2A9',
      '--dsw-alias-json-tree-number': '#F0C57F',
      '--dsw-alias-json-tree-property': '#F2A0A8',
      '--dsw-alias-json-tree-punctuation': '#D1DED3',
      '--dsw-alias-json-tree-string': '#F2B38D',
      '--dsw-alias-label-caption': '#8DA797',
      '--dsw-alias-label-deep-diving': '#D8B66F',
      '--dsw-alias-label-deep-diving-shimmer': '#F8D88E',
      '--dsw-alias-label-dimmed': '#2C473C',
      '--dsw-alias-label-on-color': '#17231E',
      '--dsw-alias-label-primary-bluish': '#F0D59A',
      '--dsw-alias-label-primary-dimmed': '#E6EFE5',
      '--dsw-alias-label-primary-foreground': '#13251F',
      '--dsw-alias-label-primary-inverted': '#182C24',
      '--dsw-alias-label-primary': '#F4F0E2',
      '--dsw-alias-label-secondary': '#BDD0C1',
      '--dsw-alias-label-shimmer': 'rgba(255, 244, 215, 0.35)',
      '--dsw-alias-label-tertiary': '#96B1A0',
      '--dsw-alias-menu-icon': '#D9E7D9',
      '--dsw-alias-link': '#EECF8A',
      '--dsw-alias-markdown-citation': '#244137',
      '--dsw-alias-markdown-code-block-banner': '#122921',
      '--dsw-alias-markdown-code-block': '#0A1A16',
      '--dsw-alias-markdown-code-segment-selected': '#224236',
      '--dsw-alias-markdown-code-segment-unselected': '#0F231D',
      '--dsw-alias-markdown-inline-code': '#1A382E',
      '--dsw-alias-markdown-placeholder': '#19372D',
      '--dsw-alias-markdown-tag': '#1B3B30',
      '--dsw-alias-scrollbar-bg-l1': '#2B4C3F',
      '--dsw-alias-scrollbar-bg-l2': '#34594A',
      '--dsw-alias-scrollbar-hover-l1': '#3A6352',
      '--dsw-alias-scrollbar-hover-l2': '#487362',
      '--dsw-alias-state-business-primary': '#E9C77C',
      '--dsw-alias-state-business-tertiary': '#233F34',
      '--dsw-alias-code-diff-added': 'rgba(108, 203, 155, 0.13)',
      '--dsw-alias-code-diff-deleted': 'rgba(255, 146, 146, 0.12)',
      '--dsw-alias-file-diff-added-bg': '#102C21',
      '--dsw-alias-file-diff-added-gutter': '#0D231A',
      '--dsw-alias-file-diff-added-marker': '#69CF9E',
      '--dsw-alias-file-diff-deleted-bg': '#2B1A20',
      '--dsw-alias-file-diff-deleted-gutter': '#231319',
      '--dsw-alias-file-diff-deleted-marker': '#F18490',
      '--dsw-alias-state-done-primary': '#E9C77C',
      '--dsw-alias-state-error-primary': '#FF9292',
      '--dsw-alias-state-error-secondary': '#FFB7B7',
      '--dsw-alias-state-idle-primary': '#496458',
      '--dsw-alias-state-success-primary': '#6CCB9B',
      '--dsw-alias-state-success-secondary': '#8EDFB8',
      '--dsw-alias-state-success-tertiary': '#1C3C31',
      '--dsw-alias-state-warn-label': '#EDC981',
      '--dsw-alias-state-warn-primary': '#E9BB69',
      '--dsw-alias-state-warn-secondary': '#F3D38F',
      '--dsw-alias-state-warn-tertiary': '#3A3020',
      '--dsw-alias-switch-thumb': '#1D382E',
      '--dsw-alias-toast-action': '#F5D99A',
      '--dsw-alias-toast-bg': '#214A3C',
      '--dsw-alias-toast-label': '#FFFBF2',
      '--dsw-alias-tooltip-bg': '#214A3C',
      '--dsw-alias-tooltip-label': '#FFFBF2',
      '--dsw-alias-trajectory-accent': '#E9C77C',
      '--dsw-specific-bubble-highlight': '#5A343D',
      '--dsw-specific-bubble': '#36262A',
      '--dsw-specific-file-upload-track': 'rgba(255, 241, 210, 0.12)',
      '--dsw-specific-guide-hero': '#254638',
      '--dsw-specific-sidebar-right-flash': '#E9C77C',
      '--dsw-specific-input-major': '#15332A',
      '--dsw-specific-login-input': '#10251E',
      '--dsw-specific-menu': 'rgba(19, 45, 37, 0.88)',
      '--dsw-specific-selector': '#1A382F',
      '--dsw-specific-sidebar-fill': '#10261F',
      '--dsw-specific-sidebar-nav-item-active-accent': '#294B3D',
      '--dsw-specific-sidebar-nav-item-active': '#1E4034',
      '--dsw-specific-tip': '#1A382F',
      '--dsw-menu-surface-fill': 'rgba(19, 45, 37, 0.88)',
      '--dsw-alias-menu-group-header-fill': 'rgba(20, 46, 38, 0.96)',
    };

    function pairPalette(light, dark) {
      const names = Object.keys(light);
      const missing = Object.keys(dark).filter(name => !(name in light));
      if (missing.length > 0) throw new Error('Noël palette: dark-only tokens: ' + missing.join(', '));
      const paired = {};
      for (const name of names) {
        if (typeof dark[name] !== 'string') throw new Error('Noël palette: missing dark value for ' + name);
        paired[name] = { light: light[name], dark: dark[name] };
      }
      return paired;
    }
    const TOKENS = pairPalette(LIGHT, DARK);

    /* Copy shown inside the Client. Plugin Manager metadata lives in locale/*.json. */
    const COPY = {
      zh: {
        'greeting': '圣诞快乐 · 愿灵感如星光闪烁',
        'snowfall': '落雪',
        'on': '开',
        'off': '关',
        'snowHint': '落雪：开启或暂停飘雪效果',
      },
      en: {
        'greeting': 'Merry Christmas · May your ideas shine like starlight',
        'snowfall': 'Snowfall',
        'on': 'On',
        'off': 'Off',
        'snowHint': 'Snowfall: turn the falling snow on or off',
      },
      ja: {
        'greeting': 'メリークリスマス · アイデアが星のように輝きますように',
        'snowfall': '降雪',
        'on': 'オン',
        'off': 'オフ',
        'snowHint': '降雪：雪の演出をオン／オフします',
      },
      es: {
        'greeting': 'Feliz Navidad · Que tus ideas brillen como estrellas',
        'snowfall': 'Nieve',
        'on': 'Sí',
        'off': 'No',
        'snowHint': 'Nieve: activar o pausar la nieve',
      },
      fr: {
        'greeting': 'Joyeux Noël · Que vos idées brillent comme des étoiles',
        'snowfall': 'Neige',
        'on': 'Oui',
        'off': 'Non',
        'snowHint': 'Neige : activer ou mettre en pause la neige',
      },
      de: {
        'greeting': 'Frohe Weihnachten · Mögen deine Ideen wie Sterne leuchten',
        'snowfall': 'Schneefall',
        'on': 'An',
        'off': 'Aus',
        'snowHint': 'Schneefall: Den Schneefall ein- oder ausschalten',
      },
      ru: {
        'greeting': 'С Рождеством! Пусть идеи сияют, как звёзды',
        'snowfall': 'Снегопад',
        'on': 'Вкл',
        'off': 'Выкл',
        'snowHint': 'Снегопад: включить или приостановить снегопад',
      },
      pt: {
        'greeting': 'Feliz Natal · Que suas ideias brilhem como estrelas',
        'snowfall': 'Neve',
        'on': 'Sim',
        'off': 'Não',
        'snowHint': 'Neve: ativar ou pausar a neve',
      },
    };

    /* ------------------------------------------------------------------ *
     * 2. Plugin-owned CSS: snow layer, greeting pill, footer snowfall
     *    switch and hero wrapper. All names are prefixed with `noel-`.
     * ------------------------------------------------------------------ */
    const CSS = `
.noel-snowfield {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none !important;
  user-select: none;
  contain: strict;
}
.noel-snowfield[data-tone='light'] {
  --noel-snow-ink: rgba(81, 125, 108, 0.46);
  --noel-gold-ink: rgba(185, 137, 57, 0.62);
  --noel-berry-ink: rgba(179, 66, 80, 0.44);
}
.noel-snowfield[data-tone='dark'] {
  --noel-snow-ink: rgba(245, 245, 225, 0.64);
  --noel-gold-ink: rgba(244, 210, 139, 0.76);
  --noel-berry-ink: rgba(238, 132, 143, 0.62);
}
.noel-flake {
  position: absolute;
  top: -10vh;
  left: var(--noel-left);
  display: block;
  width: var(--noel-size);
  height: var(--noel-size);
  color: var(--noel-snow-ink);
  opacity: 0;
  animation: noel-fall var(--noel-duration) linear infinite;
  animation-delay: var(--noel-delay);
  will-change: transform, opacity;
  pointer-events: none;
}
.noel-flake[data-kind='spark'] { color: var(--noel-gold-ink); }
.noel-flake[data-kind='berry'] { color: var(--noel-berry-ink); }
.noel-flake > svg { display: block; width: 100%; height: 100%; overflow: visible; }
@keyframes noel-fall {
  0% { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
  9% { opacity: var(--noel-alpha); }
  88% { opacity: var(--noel-alpha); }
  100% { transform: translate3d(var(--noel-drift), 128vh, 0) rotate(var(--noel-spin)); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .noel-flake {
    animation: none !important;
    top: var(--noel-static-top);
    opacity: var(--noel-alpha);
    transform: none;
  }
}
.noel-scene {
  position: absolute;
  inset: 0;
  z-index: -2;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
}
.noel-scene-svg { display: block; width: 100%; height: 100%; }
/* The scene slices to cover the Conversation column. Hide it before a
   narrower or squarer window could crop the trees into the reading flow. */
@media (max-width: 1480px), (max-aspect-ratio: 3/2) {
  .noel-scene { display: none; }
}
.noel-greeting {
  display: none;
  align-items: center;
  gap: 7px;
  box-sizing: border-box;
  height: 22px;
  padding: 0 11px 0 9px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  corner-shape: round;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);
  color: var(--dsw-alias-state-business-primary);
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0.035em;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
}
.noel-greeting-star { flex: none; color: var(--dsw-alias-state-warn-primary); opacity: 0.9; }
/* The greeting shares the statistics row. Only offer it when the viewport
   leaves enough room for the longer localized sentences beside the pills. */
@media (min-width: 1560px) {
  .noel-greeting { display: inline-flex; }
}
.noel-snow-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: calc(100% - 16px);
  height: 38px;
  margin: 4px 8px 2px;
  padding: 0 11px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
@media (hover: hover) {
  .noel-snow-toggle:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
}
.noel-snow-toggle:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}
.noel-snow-toggle-icon { flex: none; display: block; color: var(--dsw-alias-label-tertiary); transition: color 140ms ease; }
.noel-snow-toggle[aria-pressed='true'] .noel-snow-toggle-icon { color: var(--dsw-alias-state-business-primary); }
.noel-snow-toggle-label {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.noel-snow-toggle-state {
  flex: none;
  min-width: 18px;
  padding: 0 5px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  corner-shape: round;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  text-align: center;
}
.noel-snow-toggle[aria-pressed='true'] .noel-snow-toggle-state {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 36%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
  color: var(--dsw-alias-label-primary);
}
.noel-snow-toggle[data-wide='false'] {
  justify-content: center;
  gap: 0;
  width: 36px;
  height: 36px;
  margin: 0 0 2px;
  padding: 0;
  border-radius: 50%;
  corner-shape: round;
}
.noel-snow-toggle[data-wide='false'] .noel-snow-toggle-label,
.noel-snow-toggle[data-wide='false'] .noel-snow-toggle-state { display: none; }
`;

    function installStyles() {
      if (typeof document === 'undefined' || document.head === null) return undefined;
      const style = document.createElement('style');
      style.setAttribute('data-noel-skin', 'styles');
      style.textContent = CSS;
      document.head.appendChild(style);
      return () => { style.remove(); };
    }

    /* ------------------------------------------------------------------ *
     * 3. Snowfall — a plugin-owned, pointer-transparent overlay.
     *    Most flakes live in the side gutters; a few tiny, very faint ones
     *    cross the reading column. `prefers-reduced-motion` turns the fall
     *    into a still scattering of frost.
     * ------------------------------------------------------------------ */
    const FLAKES = [
      { x: 3.5, size: 15, kind: 'flake', dur: 35, phase: 0.12, alpha: 0.55, drift: 38, spin: 150 },
      { x: 7.2, size: 5, kind: 'dot', dur: 27, phase: 0.59, alpha: 0.48, drift: -22, spin: 0 },
      { x: 10.8, size: 11, kind: 'spark', dur: 39, phase: 0.78, alpha: 0.62, drift: 31, spin: 95 },
      { x: 15.4, size: 20, kind: 'flake', dur: 46, phase: 0.34, alpha: 0.42, drift: -54, spin: -180 },
      { x: 20.6, size: 8, kind: 'spark', dur: 32, phase: 0.06, alpha: 0.48, drift: 26, spin: 120 },
      { x: 24.2, size: 4, kind: 'dot', dur: 29, phase: 0.69, alpha: 0.44, drift: 28, spin: 0 },
      { x: 27.8, size: 13, kind: 'flake', dur: 41, phase: 0.47, alpha: 0.3, drift: -35, spin: 132 },
      { x: 33.5, size: 4, kind: 'dot', dur: 34, phase: 0.21, alpha: 0.22, drift: 23, spin: 0 },
      { x: 41.2, size: 8, kind: 'spark', dur: 43, phase: 0.88, alpha: 0.25, drift: 32, spin: 70 },
      { x: 47.8, size: 10, kind: 'flakedim', dur: 38, phase: 0.52, alpha: 0.2, drift: -24, spin: 110 },
      { x: 54.1, size: 4, kind: 'dot', dur: 30, phase: 0.31, alpha: 0.24, drift: 24, spin: 0 },
      { x: 59.6, size: 9, kind: 'spark', dur: 42, phase: 0.73, alpha: 0.22, drift: -30, spin: 90 },
      { x: 67.3, size: 5, kind: 'dot', dur: 26, phase: 0.15, alpha: 0.24, drift: 18, spin: 0 },
      { x: 73.2, size: 12, kind: 'flake', dur: 40, phase: 0.62, alpha: 0.34, drift: 32, spin: -150 },
      { x: 77.1, size: 4, kind: 'dot', dur: 31, phase: 0.41, alpha: 0.48, drift: 24, spin: 0 },
      { x: 81.9, size: 15, kind: 'flake', dur: 37, phase: 0.09, alpha: 0.58, drift: -40, spin: 160 },
      { x: 86.2, size: 9, kind: 'spark', dur: 28, phase: 0.56, alpha: 0.62, drift: 30, spin: 120 },
      { x: 90.4, size: 5, kind: 'dot', dur: 33, phase: 0.83, alpha: 0.52, drift: -26, spin: 0 },
      { x: 93.6, size: 19, kind: 'flake', dur: 47, phase: 0.26, alpha: 0.46, drift: -58, spin: -165 },
      { x: 96.4, size: 7, kind: 'berry', dur: 36, phase: 0.71, alpha: 0.42, drift: -24, spin: 95 },
      { x: 12.6, size: 6, kind: 'berry', dur: 35, phase: 0.93, alpha: 0.4, drift: 30, spin: 85 },
      { x: 84.7, size: 13, kind: 'flake', dur: 49, phase: 0.44, alpha: 0.5, drift: -35, spin: 160 },
      { x: 6.4, size: 8, kind: 'spark', dur: 24, phase: 0.22, alpha: 0.5, drift: 16, spin: 90 },
      { x: 89.3, size: 4, kind: 'dot', dur: 22, phase: 0.97, alpha: 0.48, drift: 18, spin: 0 },
    ];

    function snowGlyph(kind) {
      if (kind === 'dot') {
        return h('svg', { viewBox: '0 0 10 10', 'aria-hidden': 'true' }, h('circle', { cx: 5, cy: 5, r: 3.2, fill: 'currentColor' }));
      }
      if (kind === 'spark' || kind === 'berry') {
        return h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('path', { d: starPath(12, 12, kind === 'berry' ? 8 : 10), fill: 'currentColor' }));
      }
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.45', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        [0, 60, 120].map(angle => h('g', { key: angle, transform: `rotate(${angle} 12 12)` },
          h('path', { d: 'M12 2.6V21.4' }),
          h('path', { d: 'M12 5.1L9.7 3.35M12 5.1L14.3 3.35' }),
          h('path', { d: 'M12 8.6L10.2 7.1M12 8.6L13.8 7.1' }),
        )),
      );
    }

    function NoelSnowfall({ useTheme }) {
      const tone = useTheme(snapshot => snapshot.active.colorScheme);
      const on = useSyncExternalStore(snowStore.subscribe, snowStore.get);
      if (!on) return null;
      return h('div', { className: 'noel-snowfield', 'data-tone': tone, 'aria-hidden': 'true', style: { pointerEvents: 'none' } },
        FLAKES.map((flake, index) => {
          const kind = flake.kind === 'flakedim' ? 'flake' : flake.kind;
          return h('span', {
            key: index,
            className: 'noel-flake',
            'data-kind': kind,
            style: {
              '--noel-left': flake.x + '%',
              '--noel-size': flake.size + 'px',
              '--noel-duration': flake.dur + 's',
              '--noel-delay': (-flake.dur * flake.phase).toFixed(2) + 's',
              '--noel-alpha': flake.alpha,
              '--noel-drift': flake.drift + 'px',
              '--noel-spin': flake.spin + 'deg',
              '--noel-static-top': ((index * 37) % 93 + 2) + '%',
            },
          }, snowGlyph(kind));
        }),
      );
    }

    /* ------------------------------------------------------------------ *
     * 4. Small original vector marks.
     * ------------------------------------------------------------------ */
    function starPath(cx, cy, radius, pinch) {
      const t = pinch === undefined ? radius * 0.15 : pinch;
      return `M ${cx} ${cy - radius} Q ${cx + t} ${cy - t} ${cx + radius} ${cy} `
        + `Q ${cx + t} ${cy + t} ${cx} ${cy + radius} `
        + `Q ${cx - t} ${cy + t} ${cx - radius} ${cy} `
        + `Q ${cx - t} ${cy - t} ${cx} ${cy - radius} Z`;
    }

    function SnowflakeIcon({ size = 16 }) {
      return h('svg', { className: 'noel-snow-toggle-icon', width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.6', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        [0, 60, 120].map(angle => h('g', { key: angle, transform: `rotate(${angle} 12 12)` },
          h('path', { d: 'M12 2.4V21.6' }),
          h('path', { d: 'M12 5.2L9.6 3.4M12 5.2L14.4 3.4M12 8.5L10.3 7.1M12 8.5L13.7 7.1' }),
        )),
      );
    }

    function NoelStarMark({ size = 34 }) {
      const edge = typeof size === 'number' && size > 0 ? size : 34;
      return h('svg', { width: edge, height: edge, viewBox: '0 0 40 40', 'aria-hidden': 'true', focusable: 'false', style: { display: 'block', flex: 'none' } },
        h('defs', null,
          h('linearGradient', { id: 'noel-mark-pine', x1: '0', y1: '0', x2: '0.55', y2: '1' },
            h('stop', { offset: '0', stopColor: '#27816A' }),
            h('stop', { offset: '0.55', stopColor: '#17614D' }),
            h('stop', { offset: '1', stopColor: '#0B4234' }),
          ),
          h('linearGradient', { id: 'noel-mark-gold', x1: '0', y1: '0', x2: '0.4', y2: '1' },
            h('stop', { offset: '0', stopColor: '#FFE9B0' }),
            h('stop', { offset: '0.55', stopColor: '#F0C976' }),
            h('stop', { offset: '1', stopColor: '#D6A450' }),
          ),
        ),
        h('circle', { cx: 20, cy: 20.5, r: 18.4, fill: 'url(#noel-mark-pine)' }),
        h('circle', { cx: 20, cy: 20.5, r: 16.55, fill: 'none', stroke: '#F0D18A', strokeWidth: 1.1, opacity: 0.9 }),
        h('path', { d: starPath(20, 20.1, 9.6, 1.6), fill: 'url(#noel-mark-gold)' }),
        h('path', { d: starPath(20, 20.1, 4.3, 0.75), fill: '#FFF8DA', opacity: 0.67 }),
        h('circle', { cx: 11.4, cy: 28.3, r: 1.75, fill: '#E4636D' }),
        h('circle', { cx: 14.6, cy: 30.1, r: 1.3, fill: '#F08B8F' }),
        h('circle', { cx: 28.2, cy: 12.8, r: 0.95, fill: '#FFE8A9', opacity: 0.85 }),
      );
    }

    function HollySprig({ dark }) {
      const leafA = dark ? '#69BDA1' : '#2D8369';
      const leafB = dark ? '#3D9A7D' : '#1F6F59';
      const leafC = dark ? '#86CDB4' : '#4D9A81';
      const berry = dark ? '#EC6873' : '#C4414E';
      const vein = dark ? '#BCE6D2' : '#9DC9B5';
      return h('svg', { width: 24, height: 16, viewBox: '0 0 28 18', 'aria-hidden': 'true', style: { flex: 'none', display: 'block' } },
        h('path', { d: 'M13.1 12.6C9.8 11.3 5.5 8.5 2.4 4.4C7.6 4.1 11.6 6.7 13.1 12.6Z', fill: leafA }),
        h('path', { d: 'M4.8 5.7C7.6 7.1 10.3 9.5 12.3 11.7', fill: 'none', stroke: vein, strokeWidth: 0.65, strokeLinecap: 'round', opacity: 0.7 }),
        h('path', { d: 'M13 12.5C13.1 7.3 17.3 3.7 25.4 3.7C24.1 8.9 19.2 12.2 13 12.5Z', fill: leafB }),
        h('path', { d: 'M14.3 11.9C16.9 8.6 20.1 6.4 23.6 5.1', fill: 'none', stroke: vein, strokeWidth: 0.65, strokeLinecap: 'round', opacity: 0.65 }),
        h('path', { d: 'M13.4 12.6C16.8 11.8 20.7 12.8 23.6 15.7C19.5 16.8 15.8 15.5 13.4 12.6Z', fill: leafC }),
        h('circle', { cx: 11.7, cy: 13, r: 2.35, fill: berry }),
        h('circle', { cx: 14.9, cy: 14.1, r: 1.8, fill: berry }),
        h('circle', { cx: 11.05, cy: 12.3, r: 0.62, fill: '#FFF1DD', opacity: 0.6 }),
      );
    }

    function NoelGreeting({ t, useTheme }) {
      const dark = useTheme(snapshot => snapshot.active.colorScheme === 'dark');
      return h('div', { className: 'noel-greeting', role: 'note' },
        h(HollySprig, { dark }),
        h('span', null, t('greeting')),
        h('svg', { className: 'noel-greeting-star', width: 10, height: 10, viewBox: '0 0 24 24', 'aria-hidden': 'true' },
          h('path', { d: starPath(12, 12, 10), fill: 'currentColor' }),
        ),
      );
    }

    /* ------------------------------------------------------------------ *
     * 5. Snowfall preference + sidebar-foot switch.
     * ------------------------------------------------------------------ */
    function createSnowStore() {
      let value = true;
      try {
        if (typeof localStorage !== 'undefined') value = localStorage.getItem('noel-skin:snow') !== 'off';
      } catch (_) { /* Storage may be unavailable; keep the snow on. */ }
      const listeners = new Set();
      return {
        get() { return value; },
        subscribe(listener) { listeners.add(listener); return () => { listeners.delete(listener); }; },
        set(next) {
          if (value === next) return;
          value = next;
          try { if (typeof localStorage !== 'undefined') localStorage.setItem('noel-skin:snow', next ? 'on' : 'off'); } catch (_) { /* In-memory preference still works. */ }
          for (const listener of [...listeners]) listener();
        },
      };
    }
    const snowStore = createSnowStore();

    function NoelSnowToggle({ wide, t }) {
      const on = useSyncExternalStore(snowStore.subscribe, snowStore.get);
      return h('button', {
        type: 'button',
        className: 'noel-snow-toggle',
        'data-wide': String(Boolean(wide)),
        'aria-pressed': on,
        /* The wide control is named by its visible label. In the rail the
           label is display:none, so its full hint (which begins with the
           visible name) becomes the accessible name. */
        'aria-label': wide ? undefined : t('snowHint'),
        title: t('snowHint'),
        onClick: () => snowStore.set(!on),
      },
      h(SnowflakeIcon, { size: 16 }),
      h('span', { className: 'noel-snow-toggle-label' }, t('snowfall')),
      h('span', { className: 'noel-snow-toggle-state', 'aria-hidden': 'true' }, t(on ? 'on' : 'off')),
      );
    }

    /* ------------------------------------------------------------------ *
     * 6. Hero illustration.
     *    A moonlit snowbank frames the New Session home with snow-dipped
     *    firs, hand-hung glass baubles and candle-gold starlight. It sits
     *    at negative z-index only on the isolated home phase, below every
     *    interactive element. The official whale layer is left untouched.
     * ------------------------------------------------------------------ */
    const ART = {
      light: {
        snow: '#FFFDF5',
        snowSoft: '#FFF9E9',
        trunk: '#6B4A36',
        cord: '#B58B48',
        spark: '#BE8D39',
        frost: '#7DA596',
        groundA: '#EEF2E7',
        groundB: '#E6EDE1',
        groundRim: '#FFFDF5',
        far: { top: '#8DB6A1', bottom: '#6A9B85', trunk: '#7B8A76' },
        mid: { top: '#4A987E', bottom: '#2B765F', trunk: '#604738' },
        main: { top: '#257F67', bottom: '#0F5040', trunk: '#5A3F30' },
        ornament: {
          berry: '#D24C59', berryHi: '#F6A3A8',
          gold: '#EDC16C', goldHi: '#FFE9B5', goldCap: '#A8742E',
          ivory: '#FFF0CE', ivoryCap: '#C79B52',
          pine: '#1C6C56', pineCap: '#D9AD5B',
        },
        bauble: {
          berry: { fill: '#C54350', hi: '#FFD4D1', cap: '#D9A957' },
          gold: { fill: '#E9BA60', hi: '#FFF1C9', cap: '#A97732' },
          pine: { fill: '#1C6B56', hi: '#A5E0C8', cap: '#D9A957' },
        },
      },
      dark: {
        snow: '#EEF3DE',
        snowSoft: '#D7E8D5',
        trunk: '#34251E',
        cord: '#C0A360',
        spark: '#F1D58F',
        frost: '#9ACAB4',
        groundA: '#0F2820',
        groundB: '#0A1D18',
        groundRim: '#274A3B',
        far: { top: '#1E4E41', bottom: '#14362D', trunk: '#20352D' },
        mid: { top: '#27705A', bottom: '#194A3B', trunk: '#2E241E' },
        main: { top: '#318D70', bottom: '#1A5B48', trunk: '#2D211B' },
        ornament: {
          berry: '#EB606C', berryHi: '#FFC4C0',
          gold: '#F4D488', goldHi: '#FFF1C5', goldCap: '#9D793B',
          ivory: '#FFF0CB', ivoryCap: '#B69451',
          pine: '#4FB192', pineCap: '#C7A55F',
        },
        bauble: {
          berry: { fill: '#DA4A58', hi: '#FFD1CE', cap: '#D2AE66' },
          gold: { fill: '#F0CB7E', hi: '#FFF1C0', cap: '#9A783A' },
          pine: { fill: '#3B9C80', hi: '#B5F2D9', cap: '#D2AE66' },
        },
      },
    };

    const FIR_OUTLINE = 'M0 0C8 10 17 24 25 38L13 38C22 48 32 61 40 75L23 75C34 85 44 93 52 100L-52 100C-44 93 -34 85 -23 75L-40 75C-32 61 -22 48 -13 38L-25 38C-17 24 -8 10 0 0Z';
    const FIR_SNOW_RIGHT = ['M1 1.6C8.5 11.2 17 24.5 23.8 36.6', 'M13.8 39.4C22.2 48.7 31.3 61.4 38.6 73.5', 'M23.7 76.3C33.6 85.2 43 93 50 98.2'];
    const FIR_SNOW_LEFT = ['M-5 8C-12.3 19.4 -19.5 30.2 -23.4 36.5', 'M-20.6 51.1C-27.4 61.3 -34.8 70.8 -38.9 73.5', 'M-35 83.2C-41 89.3 -46.4 94.1 -50 98.2'];
    const TREE_ORNAMENTS = [
      [-4, 23, 'berry', 1.35], [9, 29, 'gold', 1.08], [-12, 18, 'ivory', 0.72],
      [-11, 52, 'gold', 1.15], [12, 58, 'berry', 1.2], [-16, 67, 'berry', 0.86],
      [7, 87, 'gold', 1.2], [-25, 88, 'berry', 1.15], [21, 91, 'ivory', 0.92],
      [-6, 78, 'berry', 0.8], [31, 84, 'gold', 0.86], [-36, 92, 'gold', 0.8],
    ];

    function firTree(art, key, spec) {
      const { cx, base, height, width, tone, ornaments = true, star = false } = spec;
      const palette = art[tone];
      const sx = width / 104;
      const sy = height / 100;
      const top = base - height;
      const transform = `translate(${cx} ${top}) scale(${sx} ${sy})`;
      const gradientId = 'noel-fir-' + key;
      const nodes = [];
      nodes.push(h('defs', { key: 'defs' },
        h('linearGradient', { id: gradientId, x1: '0', y1: '0', x2: '0.3', y2: '1' },
          h('stop', { offset: '0', stopColor: palette.top }),
          h('stop', { offset: '1', stopColor: palette.bottom }),
        ),
      ));
      nodes.push(h('rect', { key: 'trunk', x: cx - width * 0.038, y: base - height * 0.035, width: width * 0.076, height: height * 0.12, rx: width * 0.022, fill: palette.trunk }));
      nodes.push(h('path', { key: 'body', d: FIR_OUTLINE, transform, fill: `url(#${gradientId})` }));
      nodes.push(h('g', { key: 'snow', transform, fill: 'none', stroke: art.snow, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' },
        FIR_SNOW_RIGHT.map((d, i) => h('path', { key: 'r' + i, d, strokeWidth: 4.2 - i * 0.25, opacity: 0.94 - i * 0.04, vectorEffect: 'non-scaling-stroke' })),
        FIR_SNOW_LEFT.map((d, i) => h('path', { key: 'l' + i, d, strokeWidth: 2.2, opacity: 0.4, vectorEffect: 'non-scaling-stroke' })),
      ));
      if (ornaments) {
        for (let i = 0; i < TREE_ORNAMENTS.length; i++) {
          const [nx, ny, color, scale] = TREE_ORNAMENTS[i];
          const x = cx + nx * sx;
          const y = top + ny * sy;
          const radius = Math.max(2.2, height * 0.0128) * scale;
          const c = art.ornament[color];
          nodes.push(h('circle', { key: `ord-${i}`, cx: x, cy: y, r: radius, fill: c }));
          nodes.push(h('circle', { key: `orl-${i}`, cx: x - radius * 0.3, cy: y - radius * 0.32, r: radius * 0.28, fill: c === art.ornament.berry ? art.ornament.berryHi : '#FFF9E6', opacity: 0.55 }));
        }
      }
      if (star) {
        const starR = Math.max(8, height * 0.045);
        nodes.push(h('circle', { key: 'starglow', cx, cy: top - 4, r: starR * 1.65, fill: tone === 'main' ? art.spark : art.ornament.gold, opacity: tone === 'main' ? 0.10 : 0.06 }));
        nodes.push(h('path', { key: 'star', d: starPath(cx, top - 4, starR, starR * 0.18), fill: art.ornament.gold }));
        nodes.push(h('path', { key: 'starhi', d: starPath(cx, top - 4, starR * 0.42, starR * 0.09), fill: art.ornament.goldHi, opacity: 0.8 }));
      }
      return h('g', { key }, nodes);
    }

    function bauble(art, key, cx, cy, r, tone) {
      const c = art.bauble[tone];
      const capW = r * 0.5;
      const capH = r * 0.34;
      const top = cy - r - capH;
      return h('g', { key },
        h('line', { x1: cx, y1: -8, x2: cx, y2: top + 1, stroke: art.cord, strokeWidth: 1.35, opacity: 0.6 }),
        h('circle', { cx, cy, r, fill: c.fill }),
        h('circle', { cx, cy, r: r - 0.6, fill: 'none', stroke: c.cap, strokeWidth: 0.65, opacity: 0.32 }),
        h('rect', { x: cx - capW / 2, y: top, width: capW, height: capH + 0.8, rx: capH * 0.35, fill: c.cap }),
        h('path', { d: `M ${cx - r * 0.56} ${cy - r * 0.13} C ${cx - r * 0.53} ${cy - r * 0.52} ${cx - r * 0.19} ${cy - r * 0.76} ${cx + r * 0.14} ${cy - r * 0.73}`, fill: 'none', stroke: c.hi, strokeWidth: Math.max(1.3, r * 0.105), strokeLinecap: 'round', opacity: 0.67 }),
        h('path', { d: starPath(cx, cy + r * 0.15, r * (tone === 'gold' ? 0.30 : 0.36), r * 0.055), fill: tone === 'gold' ? '#FFF7DB' : art.ornament.goldHi, opacity: tone === 'gold' ? 0.82 : 0.9 }),
      );
    }

    function sparkles(art, specs) {
      return specs.map(([x, y, r, color, opacity], i) => h('g', { key: 'spark-' + i, opacity },
        h('path', { d: starPath(x, y, r, r * 0.17), fill: color === 'gold' ? art.spark : art.frost }),
        color === 'gold' && r >= 5 ? h('circle', { cx: x, cy: y, r: r * 2.25, fill: 'none', stroke: art.spark, strokeWidth: 0.55, opacity: 0.3 }) : null,
      ));
    }

    function NoelHeroBackdrop({ tone }) {
      const art = ART[tone];
      const dark = tone === 'dark';
      const trees = [
        firTree(art, 'far-left', { cx: 164, base: 772, height: 196, width: 118, tone: 'far', ornaments: false }),
        firTree(art, 'far-right', { cx: 1038, base: 772, height: 180, width: 112, tone: 'far', ornaments: false }),
        firTree(art, 'mid-left', { cx: 177, base: 780, height: 266, width: 154, tone: 'mid', ornaments: true }),
        firTree(art, 'mid-right', { cx: 1024, base: 782, height: 246, width: 148, tone: 'mid', ornaments: true }),
        firTree(art, 'main-left', { cx: 80, base: 780, height: 350, width: 208, tone: 'main', ornaments: true, star: true }),
        firTree(art, 'main-right', { cx: 1118, base: 782, height: 332, width: 200, tone: 'main', ornaments: true, star: true }),
      ];
      return h('div', { className: 'noel-scene', 'aria-hidden': 'true' },
        h('svg', { className: 'noel-scene-svg', viewBox: '0 0 1200 760', preserveAspectRatio: 'xMidYMid slice', focusable: 'false' },
          h('defs', null,
            h('radialGradient', { id: 'noel-halo-gold', cx: '50%', cy: '50%', r: '50%' },
              h('stop', { offset: '0', stopColor: art.spark, stopOpacity: dark ? 0.25 : 0.16 }),
              h('stop', { offset: '1', stopColor: art.spark, stopOpacity: 0 }),
            ),
            h('linearGradient', { id: 'noel-ground-light', x1: '0', y1: '0', x2: '0', y2: '1' },
              h('stop', { offset: '0', stopColor: art.groundA }),
              h('stop', { offset: '1', stopColor: art.groundB }),
            ),
          ),
          h('circle', { cx: 980, cy: 92, r: 170, fill: 'url(#noel-halo-gold)' }),
          h('circle', { cx: 190, cy: 86, r: 118, fill: 'url(#noel-halo-gold)', opacity: 0.55 }),
          h('path', { d: 'M0 718 C124 696 230 708 340 718 C470 730 506 708 614 711 C735 716 795 732 928 718 C1035 706 1131 694 1200 710 L1200 760 L0 760Z', fill: art.groundA }),
          h('path', { d: 'M0 735 C120 719 245 728 370 737 C514 748 632 724 752 730 C884 738 1003 732 1108 720 C1144 716 1173 713 1200 718 L1200 760 L0 760Z', fill: art.groundB }),
          h('path', { d: 'M0 718 C124 696 230 708 340 718 C470 730 506 708 614 711 C735 716 795 732 928 718 C1035 706 1131 694 1200 710', fill: 'none', stroke: art.groundRim, strokeWidth: 1.25, opacity: dark ? 0.2 : 0.9 }),
          sparkles(art, [
            [38, 76, 5, 'gold', 0.58], [214, 66, 6.5, 'gold', 0.7], [252, 184, 3.8, 'frost', 0.62],
            [34, 376, 5.6, 'gold', 0.66], [228, 344, 4.4, 'gold', 0.56], [286, 242, 2.6, 'frost', 0.58],
            [952, 64, 6, 'gold', 0.72], [1164, 102, 4.2, 'gold', 0.64], [921, 187, 3.6, 'frost', 0.64],
            [969, 352, 5.2, 'gold', 0.58], [1168, 376, 3.2, 'frost', 0.55], [278, 90, 2.4, 'frost', 0.55],
            [881, 296, 3.2, 'gold', 0.55], [239, 292, 2.2, 'gold', 0.5],
          ]),
          ...trees,
          bauble(art, 'bauble-left-berry', 88, 146, 18, 'berry'),
          bauble(art, 'bauble-left-gold', 139, 226, 13, 'gold'),
          bauble(art, 'bauble-left-pine', 52, 306, 11.5, 'pine'),
          bauble(art, 'bauble-right-gold', 1114, 154, 17.5, 'gold'),
          bauble(art, 'bauble-right-berry', 1063, 242, 12.5, 'berry'),
          bauble(art, 'bauble-right-pine', 1150, 324, 13.5, 'pine'),
        ),
      );
    }

    function NoelHeroFrame({ hero, useTheme, children }) {
      const tone = useTheme(snapshot => snapshot.active.colorScheme);
      if (!hero) return h(Fragment, null, children);
      return h(Fragment, null, h(NoelHeroBackdrop, { key: 'noel-scene', tone }), children);
    }

    /* ------------------------------------------------------------------ *
     * 7. Registration. Every resource's ownership is explicit; disposing
     *    the row removes the token layer, styles, all slots and the snow.
     * ------------------------------------------------------------------ */
    return {
      inject: ['slots', 'theme', 'locale'],
      apply(ctx) {
        ctx.effect(installStyles, 'noel-skin: styles');
        ctx.effect(() => ctx.theme.overrideTokens('@local/noel-skin', TOKENS), 'noel-skin: seasonal palettes');
        ctx.effect(() => ctx.locale.register(NS, COPY), 'noel-skin: local copy');
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'noel-skin-snowfall', order: 40,
        }, NoelSnowfall));
        ctx.slots.inject('conversation.hero.frame', () => ctx.slots.register({
          name: 'conversation.hero.frame', id: 'noel-skin-hero', order: -10,
        }, NoelHeroFrame));
        ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
          name: 'conversation.hero.brand.mark',
        }, NoelStarMark));
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock', id: 'noel-skin-greeting', order: -5, locale: NS,
        }, NoelGreeting));
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action', id: 'noel-skin-snow-toggle', order: 5, locale: NS,
        }, NoelSnowToggle));
      },
    };
  },
});
