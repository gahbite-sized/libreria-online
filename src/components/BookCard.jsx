import { useCart } from '../hooks/useCart';
import styles from './BookCard.module.css';

const COVER_PLACEHOLDER = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="130" height="180" viewBox="0 0 130 180">
  <rect width="130" height="180" fill="#EDE5D0"/>
  <rect x="10" y="10" width="110" height="160" rx="4" fill="#D4C5A9" stroke="#B8A98A" stroke-width="1"/>
  <text x="65" y="85" font-family="Georgia,serif" font-size="28" text-anchor="middle" fill="#8B7355">📚</text>
  <text x="65" y="110" font-family="Georgia,serif" font-size="10" text-anchor="middle" fill="#8B7355">Sin portada</text>
</svg>
`);

function StarRating({ rating }) {
  if (!rating) return null;
  const stars = Math.round(parseFloat(rating));
  return (
    <div className={styles.stars} aria-label={`Calificación: ${rating} de 5`}>
      {[1,2,3,4,5].map((s) => (
        <span key={s} className={s <= stars ? styles.starFilled : styles.starEmpty}>★</span>
      ))}
      <span className={styles.ratingNum}>{rating}</span>
    </div>
  );
}

export default function BookCard({ book }) {
  const { addToCart, items } = useCart();
  const inCart = items.some((i) => i.id === book.id);

  return (
    <article className={`${styles.card} fade-in`}>
      <div className={styles.coverWrap}>
        <img
          className={styles.cover}
          src={book.cover || COVER_PLACEHOLDER}
          alt={`Portada de ${book.title}`}
          loading="lazy"
          onError={(e) => { e.target.src = COVER_PLACEHOLDER; }}
        />
        <div className={styles.overlay}>
          <a
            href={`https://openlibrary.org${book.key}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.detailLink}
          >
            Ver detalles
          </a>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.subject}>{book.subject}</p>
        <h3 className={styles.title}>{book.title}</h3>
        <p className={styles.author}>por {book.author}</p>
        <div className={styles.meta}>
          {book.year !== '—' && <span className={styles.chip}>{book.year}</span>}
          {book.pages && <span className={styles.chip}>{book.pages} pág.</span>}
        </div>
        <StarRating rating={book.rating} />
      </div>

      <div className={styles.footer}>
        <button
          className={`${styles.addBtn} ${inCart ? styles.inCart : ''}`}
          onClick={() => addToCart(book)}
          aria-label={inCart ? 'Agregar otro al carrito' : 'Agregar al carrito'}
        >
          {inCart ? '✓ En el carrito' : '+ Agregar al carrito'}
        </button>
      </div>
    </article>
  );
}
