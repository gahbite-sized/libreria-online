import './index.css';
import { CartProvider } from './hooks/useCart';
import { useBooks } from './hooks/useBooks';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryBar from './components/CategoryBar';
import BookGrid from './components/BookGrid';
import CartSidebar from './components/CartSidebar';
import Footer from './components/Footer';

function AppContent() {
  const {
    books, loading, error, query, activeCategory,
    search, fetchBySubject, clear, FEATURED_SUBJECTS,
  } = useBooks();

  return (
    <>
      <Navbar onSearch={search} />
      <CartSidebar />
      <main>
        {!query && !activeCategory && !loading && <Hero onSearch={search} />}
        <CategoryBar
          categories={FEATURED_SUBJECTS}
          activeCategory={activeCategory}
          onSelect={fetchBySubject}
        />
        <BookGrid
          books={books} loading={loading} error={error}
          query={query} activeCategory={activeCategory} onClear={clear}
        />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
