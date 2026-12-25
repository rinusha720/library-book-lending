import { create } from 'zustand';
import {
  createBookRecord,
  deleteBookRecord,
  fetchBooks,
  updateBookRecord,
} from '../services/bookService';
import type { Book, BookFormValues } from '../types/book';

interface BookState {
  books: Book[];
  isLoading: boolean;
  isMutating: boolean;
  error: string | null;
  hasLoaded: boolean;
  loadBooks: () => Promise<void>;
  addBook: (values: BookFormValues) => Promise<void>;
  updateBook: (id: string, values: BookFormValues) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
  borrowBook: (id: string) => void;
  returnBook: (id: string) => void;
  clearError: () => void;
}

export const useBookStore = create<BookState>((set, get) => ({
  books: [],
  isLoading: false,
  isMutating: false,
  error: null,
  hasLoaded: false,

  loadBooks: async () => {
    if (get().hasLoaded || get().isLoading) return;
    set({ isLoading: true, error: null });
    try {
      const books = await fetchBooks();
      set({ books, isLoading: false, hasLoaded: true });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to load library books.';
      set({ error: message, isLoading: false });
    }
  },

  addBook: async (values) => {
    set({ isMutating: true, error: null });
    try {
      const newBook = await createBookRecord(values);
      set((state) => ({
        books: [newBook, ...state.books],
        isMutating: false,
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add book.';
      set({ error: message, isMutating: false });
      throw err;
    }
  },

  updateBook: async (id, values) => {
    const existing = get().books.find((book) => book.id === id);
    if (!existing) throw new Error('Book not found.');

    set({ isMutating: true, error: null });
    try {
      const updated = await updateBookRecord(existing, values);
      set((state) => ({
        books: state.books.map((book) => (book.id === id ? updated : book)),
        isMutating: false,
      }));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to update book.';
      set({ error: message, isMutating: false });
      throw err;
    }
  },

  deleteBook: async (id) => {
    set({ isMutating: true, error: null });
    try {
      await deleteBookRecord(id);
      set((state) => ({
        books: state.books.filter((book) => book.id !== id),
        isMutating: false,
      }));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to delete book.';
      set({ error: message, isMutating: false });
      throw err;
    }
  },

  borrowBook: (id) => {
    set((state) => ({
      books: state.books.map((book) => {
        if (book.id !== id || book.copiesAvailable <= 0) return book;
        const nextAvailable = book.copiesAvailable - 1;
        return {
          ...book,
          copiesAvailable: nextAvailable,
          status: nextAvailable === 0 ? 'Checked Out' : 'Available',
        };
      }),
    }));
  },

  returnBook: (id) => {
    set((state) => ({
      books: state.books.map((book) => {
        if (book.id !== id || book.copiesAvailable >= book.copiesTotal) {
          return book;
        }
        return {
          ...book,
          copiesAvailable: book.copiesAvailable + 1,
          status: 'Available',
        };
      }),
    }));
  },

  clearError: () => set({ error: null }),
}));