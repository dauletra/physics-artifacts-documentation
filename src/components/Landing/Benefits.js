import React from 'react';
import styles from './styles.module.css';

const benefits = [
  { icon: '💰', label: 'Тегін', desc: 'Claude.ai тегін жоспары жеткілікті' },
  { icon: '🎯', label: 'Оңай', desc: 'Программалау білімі қажет емес' },
  { icon: '⚡', label: 'Жылдам', desc: '5-10 минутта артефакт жасау' },
  { icon: '📈', label: 'Тиімді', desc: 'Оқушылардың түсінігін жақсартады' },
  { icon: '🔄', label: 'Икемді', desc: 'Кез келген тақырыпқа бейімделеді' },
];

export default function Benefits() {
  return (
    <section className={styles.benefitsSection}>
      <h2 className={styles.sectionTitle}>Негізгі артықшылықтар</h2>
      <div className={styles.benefitsGrid}>
        {benefits.map((b, i) => (
          <div key={i} className={styles.benefitItem}>
            <div className={styles.benefitIcon}>{b.icon}</div>
            <div className={styles.benefitLabel}>{b.label}</div>
            <div className={styles.benefitDesc}>{b.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
