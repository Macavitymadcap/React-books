import type { Book } from '@/types';

const STORAGE_KEY = 'bookCollection';

export class StorageService {
  /**
   * Load books from localStorage
   */
  static loadBooks(): Book[] | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as Book[];
      }
      return null;
    } catch (error) {
      console.error('Failed to load books from storage:', error);
      return null;
    }
  }

  /**
   * Save books to localStorage
   */
  static saveBooks(books: Book[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch (error) {
      console.error('Failed to save books to storage:', error);
    }
  }

  /**
   * Clear all books from storage
   */
  static clearBooks(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear books from storage:', error);
    }
  }
}
