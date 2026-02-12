import React from 'react';
import styles from './styles.module.css';

const features = [
  {
    icon: '📖',
    title: 'Әдістемелік негіз',
    description: 'Промпт инжинирингтен бастап сабақ жоспарына дейін',
    links: [
      { label: 'Платформаға кіріспе', to: '/intro' },
      { label: 'Сұраныс құру', to: '/prompts' },
      { label: 'Артефакт типологиясы', to: '/typology' },
      { label: 'Дидактика', to: '/didactics' },
      { label: 'Жобалау', to: '/design' },
      { label: 'Сценарийлер', to: '/scenarios' },
    ],
  },
  {
    icon: '📚',
    title: 'Пәндік кітапхана',
    description: '20+ дайын артефакт — механика, молекулалық физика, электродинамика',
    links: [
      { label: 'Механика', to: '/library/mechanics' },
      { label: 'Молекулалық физика', to: '/library/molecular' },
      { label: 'Электродинамика', to: '/library/electrodynamics' },
    ],
  },
  {
    icon: '⚡',
    title: 'Практика және мысалдар',
    description: 'Толық модульдер мен техникалық нұсқаулар',
    links: [
      { label: 'Кешенді мысалдар', to: '/examples' },
      { label: 'Ньютон заңдары модулі', to: '/examples/newtons-laws-module-kk' },
      { label: 'Техникалық құжаттама', to: '/technical' },
    ],
  },
];

export default function Features() {
  return (
    <section className={styles.featuresSection}>
      <h2 className={styles.sectionTitle}>📚 Құжаттама құрылымы</h2>
      <div className={styles.featuresGrid}>
        {features.map((f, i) => (
          <div key={i} className={styles.featureCard}>
            <div className={styles.featureIcon}>{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.description}</p>
            <ul className={styles.featureLinks}>
              {f.links.map((link, j) => (
                <li key={j}>
                  <a href={link.to}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
