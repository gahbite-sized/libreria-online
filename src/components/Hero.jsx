import styles from './Hero.module.css';

export default function Hero({ onSearch }) {
  function handleClick(term) {
    onSearch(term);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  }

  const trending = ['Gabriel García Márquez', 'Franz Kafka', 'Dostoievski', 'Octavio Paz', 'Borges'];

  return (
    <section className={styles.hero}>
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgLine}></div>
        <div className={styles.bgLine}></div>
        <div className={styles.bgLine}></div>
      </div>
      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>✦ Tu librería online de confianza</p>
        <h1 className={styles.heading}>
          Cada libro,<br />
          <em>una puerta</em><br />
          a otro mundo.
        </h1>
        <p className={styles.sub}>
          Explora más de 20 millones de obras gracias a Open Library.
          Clásicos, ciencia ficción, historia y mucho más.
        </p>
        <div className={styles.trending}>
          <span className={styles.trendingLabel}>Búsquedas populares:</span>
          {trending.map((t) => (
            <button
              key={t}
              className={styles.trendingTag}
              onClick={() => handleClick(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
