// @ts-check

/**
 * Три sidebar-а, привязанные к трём разделам в navbar
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // 📖 Әдістеме
  methodSidebar: [
    {
      type: 'doc',
      id: 'intro/index',
      label: 'Платформа туралы',
    },
    {
      type: 'doc',
      id: 'prompts/index',
      label: 'Сұраныс құру',
    },
    {
      type: 'doc',
      id: 'prompts/effective-communication-kk',
      label: 'Тиімді қарым-қатынас',
    },
    {
      type: 'doc',
      id: 'typology/index',
      label: 'Типология',
    },
    {
      type: 'doc',
      id: 'typology/artifact-types-kk',
      label: 'Артефакт түрлері',
    },
    {
      type: 'doc',
      id: 'didactics/index',
      label: 'Дидактика',
    },
    {
      type: 'doc',
      id: 'didactics/pedagogical-tasks-kk',
      label: 'Педагогикалық тапсырмалар',
    },
    {
      type: 'doc',
      id: 'design/index',
      label: 'Жобалау',
    },
    {
      type: 'doc',
      id: 'design/module-planning-kk',
      label: 'Модуль жоспарлау',
    },
    {
      type: 'doc',
      id: 'scenarios/index',
      label: 'Сценарийлер',
    },
    {
      type: 'doc',
      id: 'scenarios/lesson-types-kk',
      label: 'Сабақ түрлері',
    },
  ],

  // 📚 Кітапхана
  librarySidebar: [
    {
      type: 'doc',
      id: 'library/index',
      label: 'Кітапхана туралы',
    },
    {
      type: 'category',
      label: 'Механика',
      collapsed: false,
      items: [
        'library/mechanics/index',
        'library/mechanics/kinematics-kk',
      ],
    },
    {
      type: 'doc',
      id: 'library/molecular/index',
      label: 'Молекулалық физика',
    },
    {
      type: 'category',
      label: 'Электродинамика',
      collapsed: false,
      items: [
        'library/electrodynamics/index',
        'library/electrodynamics/circuits-kk',
      ],
    },
  ],

  // ⚡ Мысалдар
  examplesSidebar: [
    {
      type: 'doc',
      id: 'examples/index',
      label: 'Мысалдар туралы',
    },
    {
      type: 'doc',
      id: 'examples/newtons-laws-module-kk',
      label: 'Ньютон заңдары (толық)',
    },
    {
      type: 'doc',
      id: 'technical/index',
      label: 'Техникалық құжаттама',
    },
    {
      type: 'doc',
      id: 'technical/technologies-kk',
      label: 'Технологиялар (толық)',
    },
  ],
};

export default sidebars;
