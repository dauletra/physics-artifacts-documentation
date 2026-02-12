import React from 'react';
import styles from './styles.module.css';

const steps = [
  {
    title: 'Claude.ai тіркелу',
    desc: 'Тегін аккаунт жасап, платформамен танысыңыз',
    to: '/intro',
  },
  {
    title: 'Алғашқы артефакт',
    desc: 'Қарапайым симуляция жасап, нәтижені көріңіз',
    to: '/prompts',
  },
  {
    title: 'Сабақта қолдану',
    desc: 'Дайын сценарийлер бойынша сабағыңызға енгізіңіз',
    to: '/scenarios',
  },
];

export default function QuickStart() {
  return (
    <section className={styles.quickStartSection}>
      <h2 className={styles.sectionTitle}>🚀 Жылдам бастау</h2>
      <div className={styles.stepsGrid}>
        {steps.map((s, i) => (
          <a key={i} href={s.to} className={styles.stepCard} style={{textDecoration: 'none', color: 'inherit'}}>
            <div className={styles.stepNumber}>{i + 1}</div>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
