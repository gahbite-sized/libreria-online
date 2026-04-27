import { useState, useCallback } from 'react';
import axios from 'axios';

const BASE_URL = 'https://openlibrary.org';

// Default categories to show on the homepage
const FEATURED_SUBJECTS = [
  { label: 'Clásicos', subject: 'classics', emoji: '📚' },
  { label: 'Ciencia ficción', subject: 'science_fiction', emoji: '🚀' },
  { label: 'Historia', subject: 'history', emoji: '🏛️' },
  { label: 'Filosofía', subject: 'philosophy', emoji: '💭' },
];

function formatBook(doc) {
  const coverId = doc.cover_i || doc.cover_edition_key;
  return {
    id: doc.key || doc.edition_key?.[0] || Math.random().toString(),
    title: doc.title || 'Sin título',
    author: doc.author_name?.[0] || doc.authors?.[0]?.name || 'Autor desconocido',
    year: doc.first_publish_year || doc.publish_date?.[0] || '—',
    cover: coverId
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
      : null,
    subject: doc.subject?.[0] || 'General',
    isbn: doc.isbn?.[0] || null,
    pages: doc.number_of_pages_median || null,
    rating: doc.ratings_average ? parseFloat(doc.ratings_average).toFixed(1) : null,
    key: doc.key,
  };
}

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  const search = useCallback(async (searchQuery) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    setActiveCategory(null);
    setQuery(searchQuery);
    try {
      const res = await axios.get(`${BASE_URL}/search.json`, {
        params: { q: searchQuery, limit: 20, language: 'spa,eng' },
      });
      const results = (res.data.docs || []).map(formatBook);
      setBooks(results);
    } catch (err) {
      setError('No se pudo conectar con la API. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchBySubject = useCallback(async (subject, label) => {
    setLoading(true);
    setError(null);
    setQuery('');
    setActiveCategory(label);
    try {
      const res = await axios.get(`${BASE_URL}/subjects/${subject}.json`, {
        params: { limit: 20 },
      });
      const works = res.data.works || [];
      const results = works.map((w) => ({
        id: w.key,
        title: w.title || 'Sin título',
        author: w.authors?.[0]?.name || 'Autor desconocido',
        year: w.first_publish_year || '—',
        cover: w.cover_id
          ? `https://covers.openlibrary.org/b/id/${w.cover_id}-M.jpg`
          : null,
        subject: label,
        pages: null,
        rating: null,
        key: w.key,
      }));
      setBooks(results);
    } catch (err) {
      setError('Error al cargar la categoría. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setBooks([]);
    setQuery('');
    setActiveCategory(null);
    setError(null);
  }, []);

  return {
    books,
    loading,
    error,
    query,
    activeCategory,
    search,
    fetchBySubject,
    clear,
    FEATURED_SUBJECTS,
  };
}
