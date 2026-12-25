import { Link } from 'react-router-dom';
import type { Book } from '../types/book';

interface BookCardProps {
  book: Book;
  onBorrow: (id: string) => void;
  onReturn: (id: string) => void;
}

export function BookCard({ book, onBorrow, onReturn }: BookCardProps) {
  const canBorrow = book.copiesAvailable > 0;
  const canReturn = book.copiesAvailable < book.copiesTotal;

  return (
    <article className="book-card">
      <div className="book-card__header">
        <span className="book-card__genre">{book.genre}</span>
        <span className={`badge badge--${book.status.toLowerCase().replace(/\s+/g, '-')}`}>
          {book.status}
        </span>
      </div>

      <h2 className="book-card__title">
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p className="book-card__author">by {book.author}</p>
      <p className="book-card__meta">
        ISBN: {book.isbn} · {book.publicationYear}
      </p>

      <p className="book-card__copies">
        Copies available: <strong>{book.copiesAvailable}</strong> / {book.copiesTotal}
      </p>

      <div className="book-card__actions">
        <Link to={`/books/${book.id}`} className="btn btn--ghost">
          Details
        </Link>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => onBorrow(book.id)}
          disabled={!canBorrow}
        >
          Borrow
        </button>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => onReturn(book.id)}
          disabled={!canReturn}
        >
          Return
        </button>
      </div>
    </article>
  );
}