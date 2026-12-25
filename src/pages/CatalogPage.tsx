import { useEffect, useMemo, useState } from 'react';
import { BookCard } from '../components/BookCard';
import { FilterBar } from '../components/FilterBar';
import { StatusBanner } from '../components/StatusBanner';
import { useBookStore } from '../store/useBookStore';
import type { BookStatus } from '../types/book';

export function CatalogPage() {
  const books = useBookStore((state) => state.books);
  const isLoading = useBookStore((state) => state.isLoading);
  const error = useBookStore((state) => state.error);
  const loadBooks = useBookStore((state) => state.loadBooks);
  const borrowBook = useBookStore((state) => state.borrowBook);
  const returnBook = useBookStore((state) => state.returnBook);
  const clearError = useBookStore((state) => state.clearError);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | BookStatus>('All');
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    void loadBooks();
  }, [loadBooks]);

  const genres = useMemo(() => {
    const unique = new Set(books.map((b) => b.genre));
    return Array.from(unique).sort();
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.isbn.toLowerCase().includes(q);
      const matchesGenre = selectedGenre === 'All' || book.genre === selectedGenre;
      const matchesStatus =
        selectedStatus === 'All' || book.status === selectedStatus;
      return matchesQuery && matchesGenre && matchesStatus;
    });
  }, [books, searchQuery, selectedGenre, selectedStatus]);

  const handleBorrow = (id: string) => {
    borrowBook(id);
    setNotice('Book borrowed. Available copy count updated.');
  };

  const handleReturn = (id: string) => {
    returnBook(id);
    setNotice('Book returned. Available copy count updated.');
  };

  return (
    <main className="container">
      <section className="page-header">
        <h1>Library Book Catalog</h1>
        <p>Browse available titles, filter by genre or status, and manage lending.</p>
      </section>

      {error && (
        <StatusBanner variant="error" message={error} onDismiss={clearError} />
      )}
      {notice && (
        <StatusBanner
          variant="success"
          message={notice}
          onDismiss={() => setNotice(null)}
        />
      )}

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
        genres={genres}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        resultCount={filteredBooks.length}
      />

      {isLoading ? (
        <p className="status-text" role="status">
          Loading library catalog...
        </p>
      ) : filteredBooks.length === 0 ? (
        <p className="status-text">No books match your current filters.</p>
      ) : (
        <section className="catalog-grid" aria-label="Books list">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onBorrow={handleBorrow}
              onReturn={handleReturn}
            />
          ))}
        </section>
      )}
    </main>
  );
}