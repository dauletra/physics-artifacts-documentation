import React from 'react';
import styles from './styles.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.heroTitle}>
        Claude.ai арқылы физика артефакттарын жасау
      </h1>
      <p className={styles.heroSubtitle}>
        Физика мұғалімдеріне арналған толық әдістемелік құрал — интерактивті
        симуляциялар, виртуалды зертханалар және оқу материалдарын AI көмегімен
        жасаңыз
      </p>
      <div className={styles.heroButtons}>
        <a href="/intro" className={`${styles.heroBtn} ${styles.heroBtnPrimary}`}>
          🚀 Бастау
        </a>
        <a
          href="https://random-teacher.web.app"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.heroBtn} ${styles.heroBtnSecondary}`}
        >
          🔬 Артефакттарды көру
        </a>
      </div>
    </section>
  );
}
