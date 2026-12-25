import type { Book, BookFormValues } from '../types/book';

const BOOKS_DATA_URL = `${import.meta.env.BASE_URL}data/books.json`;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchBooks(): Promise<Book[]> {
  await delay(350);

  const response = await fetch(BOOKS_DATA_URL);
  if (!response.ok) {
    throw new Error(`Failed to load library catalog (HTTP ${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Invalid catalog format: expected a list of books.');
  }

  return data as Book[];
}

export async function createBookRecord(values: BookFormValues): Promise<Book> {
  await delay(200);
  return {
    id: `bk-${Date.now()}`,
    ...values,
    copiesAvailable: values.copiesTotal,
    status: values.copiesTotal > 0 ? 'Available' : 'Checked Out',
  };
}

export async function updateBookRecord(
  existing: Book,
  values: BookFormValues
): Promise<Book> {
  await delay(200);
  const borrowedCount = Math.max(0, existing.copiesTotal - existing.copiesAvailable);
  const nextAvailable = Math.max(0, values.copiesTotal - borrowedCount);

  return {
    ...existing,
    ...values,
    copiesAvailable: nextAvailable,
    status: nextAvailable > 0 ? 'Available' : 'Checked Out',
  };
}

export async function deleteBookRecord(id: string): Promise<string> {
  await delay(150);
  return id;
}