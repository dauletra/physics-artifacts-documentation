// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Physics Artifacts',
  tagline: 'Платформа для создания интерактивных образовательных артефактов по физике',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://create-physics-artifacts.web.app',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'dauletra', // Usually your GitHub org/user name.
  projectName: 'physics-artifacts-documentation', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'kk',
    locales: ['kk'],
    localeConfigs: {
      kk: {
        label: 'Қазақша',
        direction: 'ltr',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Physics Artifacts',
        logo: {
          alt: 'Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'methodSidebar',
            label: '📖 Әдістеме',
            position: 'left',
          },
          {
            type: 'docSidebar',
            sidebarId: 'librarySidebar',
            label: '📚 Кітапхана',
            position: 'left',
          },
          {
            type: 'docSidebar',
            sidebarId: 'examplesSidebar',
            label: '⚡ Мысалдар',
            position: 'left',
          },
          {
            to: 'https://instagram.com/daulet.fa',
            label: 'Instagram',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Әдістеме',
            items: [
              {
                label: 'Claude.ai кіріспе',
                to: '/intro',
              },
              {
                label: 'Промпт инжиниринг',
                to: '/prompts',
              },
              {
                label: 'Дидактика',
                to: '/didactics',
              }
            ],
          },
          {
            title: 'Материалдар',
            items: [
              {
                label: 'Механика',
                to: '/library/mechanics',
              },
              {
                label: 'Молекулалық физика',
                to: '/library/molecular',
              },
              {
                label: 'Электродинамика',
                to: '/library/electrodynamics',
              },
            ],
          },
          {
            title: 'Проекттер',
            items: [
              {
                label: 'Ньютон заңдары (Модуль)',
                to: '/examples/newtons-laws-module-kk',
              },
              {
                label: 'Проект авторы',
                href: 'https://instagram.com/daulet.fa',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Create Physics Artifacts, Inc. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
