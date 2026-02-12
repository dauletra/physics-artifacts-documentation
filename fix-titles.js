const fs = require('fs');
const path = require('path');

const fixes = {
  'docs/01-intro/overview.md': {
    title: 'Платформаның мүмкіндіктері',
    label: 'Мүмкіндіктер'
  },
  'docs/02-prompts/index.md': {
    title: 'Сұраныс құру әдістемесі',
    label: 'Промпттар'
  },
  'docs/02-prompts/basics.md': {
    title: 'Промпттардың негіздері',
    label: 'Негіздер'
  },
  'docs/03-typology/index.md': {
    title: 'Интерактивті материалдардың типологиясы',
    label: 'Типология'
  },
  'docs/04-didactics/index.md': {
    title: 'Дидактикалық негіздер',
    label: 'Дидактика'
  },
  'docs/04-didactics/goals.md': {
    title: 'Оқу мақсаттары',
    label: 'Мақсаттар'
  },
  'docs/05-design/index.md': {
    title: 'Оқу модульдерін жобалау',
    label: 'Жобалау'
  },
  'docs/06-library/index.md': {
    title: 'Пәндік кітапхана',
    label: 'Кітапхана'
  },
  'docs/06-library/mechanics/index.md': {
    title: 'Механика',
    label: 'Механика'
  },
  'docs/06-library/molecular/index.md': {
    title: 'Молекулалық физика',
    label: 'Молекулалық физика'
  },
  'docs/06-library/electrodynamics/index.md': {
    title: 'Электродинамика',
    label: 'Электродинамика'
  },
  'docs/07-scenarios/index.md': {
    title: 'Әдістемелік сценарийлер',
    label: 'Сценарийлер'
  },
  'docs/08-examples/index.md': {
    title: 'Кешенді мысалдар',
    label: 'Мысалдар'
  },
  'docs/09-technical/index.md': {
    title: 'Техникалық құжаттама',
    label: 'Техникалық'
  },
  'docs/index.md': {
    title: 'Басты бет',
    label: 'Басты'
  }
};

Object.entries(fixes).forEach(([filePath, { title, label }]) => {
  const fullPath = path.join(__dirname, filePath);

  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');

    // Replace frontmatter
    content = content.replace(
      /---[\s\S]*?---/,
      `---
sidebar_position: 1
sidebar_label: "${label}"
title: "${title}"
---`
    );

    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`✓ Fixed: ${filePath}`);
  } else {
    console.log(`✗ Not found: ${filePath}`);
  }
});

console.log('\nДone! All titles fixed.');
