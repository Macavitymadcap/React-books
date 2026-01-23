import { useState, useEffect } from 'react';
import type { Book, BookFormData } from '@/types';
import { BookService } from '@/services/bookService';
import { StorageService } from '@/services/storageService';

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);

  // Load books from storage on mount
  useEffect(() => {
    const stored = StorageService.loadBooks();
    if (stored) {
      setBooks(stored);
    }
  }, []);

  // Save books to storage whenever they change
  useEffect(() => {
    StorageService.saveBooks(books);
  }, [books]);

  /**
   * Add a new book from form data
   */
  const addBook = (bookData: BookFormData) => {
    const newBook = BookService.createBook(bookData);
    setBooks((prev) => [...prev, newBook]);
    return newBook;
  };

  /**
   * Add a book from search result
   */
  const addBookFromSearch = (result: {
    isbn: string | null;
    title: string;
    authors: string[];
    publisher: string | null;
    publishedDate: string | null;
    description: string | null;
    thumbnail: string | null;
    pageCount: number | null;
    categories: string[] | null;
  }) => {
    const newBook = BookService.createBookFromSearch(result);
    setBooks((prev) => [...prev, newBook]);
    return newBook;
  };

  /**
   * Update an existing book
   */
  const updateBook = (updatedBook: Book) => {
    setBooks((prev) => prev.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
  };

  /**
   * Delete a book by ID
   */
  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  /**
   * Import books from array
   */
  const importBooks = (importedBooks: Book[]) => {
    const existingIds = new Set(books.map((b) => b.id));
    const newBooks = importedBooks.filter((b) => !existingIds.has(b.id));
    setBooks((prev) => [...prev, ...newBooks]);
    return newBooks.length;
  };

  return {
    books,
    setBooks,
    addBook,
    addBookFromSearch,
    updateBook,
    deleteBook,
    importBooks,
  };
}
