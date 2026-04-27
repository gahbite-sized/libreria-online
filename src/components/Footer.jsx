import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.brand}>📖 Páginas &amp; Co.</p>
          <p className={styles.copy}>Proyecto académico — Desarrollo Web con React.js</p>
          <p className={styles.copy}>Datos provistos por <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer">Open Library API</a> (Internet Archive)</p>
        </div>
        <div className={styles.links}>
          <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer">Open Library</a>
          <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">Vite</a>
          <a href="https://react.dev" target="_blank" rel="noopener noreferrer">React</a>
        </div>
      </div>
    </footer>
  );
}
