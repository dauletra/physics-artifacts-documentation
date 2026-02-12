import React from 'react';
import styles from './styles.module.css';

const audience = [
  { icon: '👨‍🏫', label: 'Физика мұғалімдері (7-11 сынып)' },
  { icon: '📚', label: 'Әдіскерлер және тренерлер' },
  { icon: '🎓', label: 'Студенттер (болашақ мұғалімдер)' },
  { icon: '🔬', label: 'Білім беру технологтары' },
];

export default function Audience() {
  return (
    <section className={styles.audienceSection}>
      <h2 className={styles.sectionTitle}>💡 Кімге арналған</h2>
      <div className={styles.audienceGrid}>
        {audience.map((a, i) => (
          <div key={i} className={styles.audienceItem}>
            <div className={styles.audienceIcon}>{a.icon}</div>
            <div className={styles.audienceLabel}>{a.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
