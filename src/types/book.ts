export type BookStatus = 'Available' | 'Checked Out' | 'Reserved';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  publicationYear: number;
  copiesTotal: number;
  copiesAvailable: number;
  status: BookStatus;
  summary: string;
}

export interface BookFormValues {
  title: string;
  author: string;
  isbn: string;
  genre: string;
  publicationYear: number;
  copiesTotal: number;
  summary: string;
}