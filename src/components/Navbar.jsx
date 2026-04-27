import { useState } from 'react';
import { useCart } from '../hooks/useCart';
import styles from './Navbar.module.css';

export default function Navbar({ onSearch }) {
  const { count, setIsOpen } = useCart();
  const [searchVal, setSearchVal] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (searchVal.trim()) {
      onSearch(searchVal.trim());
      setMenuOpen(false);
    }
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <span className={styles.logoIcon}>📖</span>
          <div>
            <span className={styles.logoName}>Páginas &amp; Co.</span>
            <span className={styles.logoTag}>Librería Online</span>
          </div>
        </div>

        {/* Search — center */}
        <form className={styles.searchForm} onSubmit={handleSubmit}>
          <input
            className={styles.searchInput}
            type="search"
            placeholder="Busca por título, autor o tema…"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            aria-label="Buscar libros"
          />
          <button className={styles.searchBtn} type="submit" aria-label="Buscar">
            🔍
          </button>
        </form>

        {/* Actions */}
        <div className={styles.actions}>
          <button
            className={styles.cartBtn}
            onClick={() => setIsOpen(true)}
            aria-label={`Carrito con ${count} artículos`}
          >
            🛒
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </button>
          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menú"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <form onSubmit={handleSubmit} className={styles.mobileForm}>
            <input
              className={styles.searchInput}
              type="search"
              placeholder="Busca libros…"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
            />
            <button className={styles.searchBtn} type="submit">🔍</button>
          </form>
        </div>
      )}
    </header>
  );
}
