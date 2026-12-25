import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { StatusBanner } from '../components/StatusBanner';
import { useBookStore } from '../store/useBookStore';

export function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const books = useBookStore((state) => state.books);
  const isLoading = useBookStore((state) => state.isLoading);
  const error = useBookStore((state) => state.error);
  const loadBooks = useBookStore((state) => state.loadBooks);
  const borrowBook = useBookStore((state) => state.borrowBook);
  const returnBook = useBookStore((state) => state.returnBook);

  useEffect(() => {
    void loadBooks();
  }, [loadBooks]);

  const book = books.find((item) => item.id === id);

  if (isLoading && !book) {
    return (
      <main className="container">
        <p className="status-text" role="status">
          Loading book details...
        </p>
      </main>
    );
  }

  if (!book) {
    return (
      <main className="container">
        <StatusBanner variant="error" message="Requested book was not found." />
        <Link to="/" className="btn btn--secondary">
          Back to Catalog
        </Link>
      </main>
    );
  }

  const canBorrow = book.copiesAvailable > 0;
  const canReturn = book.copiesAvailable < book.copiesTotal;

  return (
    <main className="container">
      <Link to="/" className="back-link">
        ← Back to Catalog
      </Link>

      {error && <StatusBanner variant="error" message={error} />}

      <article className="detail-card">
        <div className="detail-card__meta">
          <span className="book-card__genre">{book.genre}</span>
          <span className={`badge badge--${book.status.toLowerCase().replace(/\s+/g, '-')}`}>
            {book.status}
          </span>
        </div>

        <h1>{book.title}</h1>
        <p className="detail-card__author">Author: {book.author}</p>
        <p className="detail-card__summary">{book.summary}</p>

        <dl className="detail-card__specs">
          <div>
            <dt>ISBN</dt>
            <dd>{book.isbn}</dd>
          </div>
          <div>
            <dt>Publication Year</dt>
            <dd>{book.publicationYear}</dd>
          </div>
          <div>
            <dt>Available Copies</dt>
            <dd>
              {book.copiesAvailable} / {book.copiesTotal}
            </dd>
          </div>
        </dl>

        <div className="detail-card__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => borrowBook(book.id)}
            disabled={!canBorrow}
          >
            Borrow Copy
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => returnBook(book.id)}
            disabled={!canReturn}
          >
            Return Copy
          </button>
        </div>
      </article>
    </main>
  );
}