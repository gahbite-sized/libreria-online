import BookCard from './BookCard';
import styles from './BookGrid.module.css';

function Spinner() {
  return (
    <div className={styles.spinnerWrap} aria-label="Cargando libros…">
      <div className={styles.spinner}></div>
      <p>Buscando en Open Library…</p>
    </div>
  );
}

export default function BookGrid({ books, loading, error, query, activeCategory, onClear }) {
  if (loading) return <Spinner />;

  if (error) {
    return (
      <div className={styles.message}>
        <span className={styles.errorIcon}>⚠️</span>
        <p>{error}</p>
      </div>
    );
  }

  if (books.length === 0 && !query && !activeCategory) return null;

  if (books.length === 0) {
    return (
      <div className={styles.message}>
        <span>😔</span>
        <p>No encontramos resultados para <strong>&ldquo;{query || activeCategory}&rdquo;</strong>.</p>
        <button className={styles.clearBtn} onClick={onClear}>Volver al inicio</button>
      </div>
    );
  }

  const heading = query
    ? `Resultados para "${query}"`
    : `Categoría: ${activeCategory}`;

  return (
    <section id="catalog" className={styles.section}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{heading}</h2>
          <span className={styles.count}>{books.length} libros</span>
          <button className={styles.clearBtn} onClick={onClear}>✕ Limpiar</button>
        </div>
        <div className={styles.grid}>
          {books.map((book, idx) => (
            <div
              key={book.id}
              style={{ animationDelay: `${Math.min(idx * 40, 400)}ms` }}
            >
              <BookCard book={book} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
