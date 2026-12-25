import { type FormEvent, useEffect, useState } from 'react';
import { ConfirmModal } from '../components/ConfirmModal';
import { StatusBanner } from '../components/StatusBanner';
import { useBookStore } from '../store/useBookStore';
import type { Book, BookFormValues } from '../types/book';

const EMPTY_FORM: BookFormValues = {
  title: '',
  author: '',
  isbn: '',
  genre: 'Software Engineering',
  publicationYear: 2025,
  copiesTotal: 3,
  summary: '',
};

export function LibrarianAdminPage() {
  const books = useBookStore((state) => state.books);
  const isLoading = useBookStore((state) => state.isLoading);
  const isMutating = useBookStore((state) => state.isMutating);
  const error = useBookStore((state) => state.error);
  const loadBooks = useBookStore((state) => state.loadBooks);
  const addBook = useBookStore((state) => state.addBook);
  const updateBook = useBookStore((state) => state.updateBook);
  const deleteBook = useBookStore((state) => state.deleteBook);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<BookFormValues>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

  useEffect(() => {
    void loadBooks();
  }, [loadBooks]);

  const startEdit = (book: Book) => {
    setEditingId(book.id);
    setFormValues({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      genre: book.genre,
      publicationYear: book.publicationYear,
      copiesTotal: book.copiesTotal,
      summary: book.summary,
    });
    setFormError(null);
    setFeedback(null);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormValues(EMPTY_FORM);
    setFormError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formValues.title.trim() || !formValues.author.trim() || !formValues.isbn.trim()) {
      setFormError('Title, author, and ISBN are required.');
      return;
    }
    if (formValues.copiesTotal < 1) {
      setFormError('Total copies must be at least 1.');
      return;
    }

    setFormError(null);
    try {
      if (editingId) {
        await updateBook(editingId, formValues);
        setFeedback('Book record updated.');
      } else {
        await addBook(formValues);
        setFeedback('New book added to the catalog.');
      }
      resetForm();
    } catch {
      setFormError('Unable to save book record.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!bookToDelete) return;
    try {
      await deleteBook(bookToDelete.id);
      setFeedback(`Removed "${bookToDelete.title}" from the catalog.`);
      if (editingId === bookToDelete.id) resetForm();
      setBookToDelete(null);
    } catch {
      setBookToDelete(null);
    }
  };

  return (
    <main className="container">
      <section className="page-header">
        <h1>Librarian Desk</h1>
        <p>Create, edit, and remove library catalog records in client-side state.</p>
      </section>

      {error && <StatusBanner variant="error" message={error} />}
      {formError && <StatusBanner variant="error" message={formError} />}
      {feedback && (
        <StatusBanner
          variant="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      )}

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h2>{editingId ? 'Edit Book' : 'Add New Book'}</h2>

        <div className="form__grid">
          <div className="form__group">
            <label htmlFor="book-title">Title</label>
            <input
              id="book-title"
              type="text"
              value={formValues.title}
              onChange={(e) => setFormValues({ ...formValues, title: e.target.value })}
              required
            />
          </div>

          <div className="form__group">
            <label htmlFor="book-author">Author</label>
            <input
              id="book-author"
              type="text"
              value={formValues.author}
              onChange={(e) => setFormValues({ ...formValues, author: e.target.value })}
              required
            />
          </div>

          <div className="form__group">
            <label htmlFor="book-isbn">ISBN</label>
            <input
              id="book-isbn"
              type="text"
              value={formValues.isbn}
              onChange={(e) => setFormValues({ ...formValues, isbn: e.target.value })}
              required
            />
          </div>

          <div className="form__group">
            <label htmlFor="book-genre">Genre</label>
            <input
              id="book-genre"
              type="text"
              value={formValues.genre}
              onChange={(e) => setFormValues({ ...formValues, genre: e.target.value })}
            />
          </div>

          <div className="form__group">
            <label htmlFor="book-year">Publication Year</label>
            <input
              id="book-year"
              type="number"
              value={formValues.publicationYear}
              onChange={(e) =>
                setFormValues({
                  ...formValues,
                  publicationYear: Number(e.target.value),
                })
              }
            />
          </div>

          <div className="form__group">
            <label htmlFor="book-copies">Total Copies</label>
            <input
              id="book-copies"
              type="number"
              min={1}
              value={formValues.copiesTotal}
              onChange={(e) =>
                setFormValues({
                  ...formValues,
                  copiesTotal: Number(e.target.value),
                })
              }
            />
          </div>
        </div>

        <div className="form__group">
          <label htmlFor="book-summary">Summary</label>
          <textarea
            id="book-summary"
            rows={3}
            value={formValues.summary}
            onChange={(e) => setFormValues({ ...formValues, summary: e.target.value })}
          />
        </div>

        <div className="form__actions">
          <button type="submit" className="btn btn--primary" disabled={isMutating}>
            {isMutating ? 'Saving...' : editingId ? 'Save Changes' : 'Add Book'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={resetForm}
              disabled={isMutating}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <section className="card" aria-label="Manage books">
        <h2>Catalog Records ({books.length})</h2>
        {isLoading ? (
          <p className="status-text">Loading records...</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Status</th>
                  <th>Copies</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.status}</td>
                    <td>
                      {book.copiesAvailable}/{book.copiesTotal}
                    </td>
                    <td className="table-actions">
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => startEdit(book)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn--danger btn--sm"
                        onClick={() => setBookToDelete(book)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <ConfirmModal
        isOpen={Boolean(bookToDelete)}
        title="Delete Book Record"
        description={
          bookToDelete
            ? `Are you sure you want to remove "${bookToDelete.title}" from the catalog?`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setBookToDelete(null)}
        isBusy={isMutating}
      />
    </main>
  );
}