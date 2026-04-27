import styles from './CategoryBar.module.css';

export default function CategoryBar({ categories, activeCategory, onSelect }) {
  return (
    <section className={styles.bar} aria-label="Categorías">
      <div className={`container ${styles.inner}`}>
        <span className={styles.label}>Explorar por categoría:</span>
        <div className={styles.pills}>
          {categories.map((cat) => (
            <button
              key={cat.subject}
              className={`${styles.pill} ${activeCategory === cat.label ? styles.active : ''}`}
              onClick={() => onSelect(cat.subject, cat.label)}
              aria-pressed={activeCategory === cat.label}
            >
              <span aria-hidden="true">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
