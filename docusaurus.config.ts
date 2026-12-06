import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Black Death City',
  tagline: 'A miniatures-agnostic narrative skirmish game set in a city ruined by plague (Playtest v1.20)',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://bdc-wiki.palanka.org',
  baseUrl: '/',

  organizationName: 'davidrosillo',
  projectName: 'bdc-wiki',

  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'warn' } },

  // Multi-language (i18n) ready:
  // To enable Spanish ('es') or other languages later:
  // 1. Add 'es' to `locales` (e.g. ['en', 'es']) and `localeConfigs`.
  // 2. Uncomment `{ type: 'localeDropdown', position: 'right' }` in `themeConfig.navbar.items`.
  // 3. Run `npm run write-translations -- --locale es` and place translated docs in `i18n/es/docusaurus-plugin-content-docs/current/`.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
      es: {
        label: 'Español',
        htmlLang: 'es-ES',
      },
    },
  },

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'color-scheme',
        content: 'light dark',
      },
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en', 'es'],
        indexDocs: true,
        indexBlog: false,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig: {
    image: 'img/crest.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'Black Death City',
      logo: {
        alt: 'Black Death City Crest',
        src: 'img/crest.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'rulesSidebar',
          position: 'left',
          label: 'Rules',
        },
        {
          to: '/docs/warbands',
          label: 'Warbands',
          position: 'left',
        },
        {
          to: '/docs/scenarios',
          label: 'Scenarios',
          position: 'left',
        },
        {
          to: '/docs/campaigns',
          label: 'Campaigns',
          position: 'left',
        },
        {
          to: '/docs/changelog',
          label: 'v1.20',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Rulebook',
          items: [
            { label: 'Introduction', to: '/docs/introduction' },
            { label: 'Core Concepts', to: '/docs/core-concepts' },
            { label: 'Battles', to: '/docs/battles' },
            { label: 'Scenarios', to: '/docs/scenarios' },
            { label: 'Reference', to: '/docs/reference' },
          ],
        },
        {
          title: 'Warbands & Campaigns',
          items: [
            { label: 'Warbands Overview', to: '/docs/warbands' },
            { label: 'Guild Mercenaries', to: '/docs/warbands/guild-mercenaries' },
            { label: 'Verminkin', to: '/docs/warbands/verminkin' },
            { label: 'Death Covens', to: '/docs/warbands/death-covens' },
            { label: 'The Blighted Cloister', to: '/docs/warbands/blighted-cloister' },
            { label: 'Nachtwraiths', to: '/docs/warbands/nachtwraiths' },
            { label: 'Campaigns', to: '/docs/campaigns' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'Official Website', href: 'https://www.BlackDeathCity.com' },
            { label: 'Version & Changelog (v1.20)', to: '/docs/changelog' },
          ],
        },
      ],
      copyright: `Black Death City by Sam Pearson (Playtest v1.20). Community Rules Wiki hosted on bdc-wiki.palanka.org.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
