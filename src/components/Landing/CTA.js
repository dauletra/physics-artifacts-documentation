import React from 'react';
import styles from './styles.module.css';

export default function CTA() {
  return (
    <section className={styles.ctaSection}>
      <h2>Бүгін бастаңыз!</h2>
      <p>
        20+ дайын артефакттарды random-teacher.web.app сайтында көріңіз немесе
        өзіңіздің бірінші артефактыңызды жасаңыз
      </p>
      <a
        href="https://random-teacher.web.app"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.ctaBtn}
      >
        🔬 Артефакттарды ашу
      </a>
    </section>
  );
}
