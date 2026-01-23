import type { Book } from '@/types';

export class ExportService {
  /**
   * Export books to JSON file
   */
  static exportToJSON(books: Book[]): void {
    const dataStr = JSON.stringify(books, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    const date = new Date().toISOString().split('T')[0];

    link.href = url;
    link.download = `book-collection-${date}.json`;
    link.click();

    URL.revokeObjectURL(url);
  }

  /**
   * Import books from JSON file
   */
  static async importFromJSON(file: File): Promise<Book[]> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const result = e.target?.result;
          if (typeof result !== 'string') {
            throw new Error('Invalid file content');
          }

          const importedBooks = JSON.parse(result);

          if (!Array.isArray(importedBooks)) {
            throw new Error('Invalid JSON format. Expected an array of books.');
          }

          // Validate basic structure of imported books
          const validBooks = importedBooks.filter(
            (book: { id: number | string; title: string; author: string }) =>
              book.id &&
              book.title &&
              book.author &&
              typeof book.title === 'string' &&
              typeof book.author === 'string'
          );

          resolve(validBooks as Book[]);
        } catch (error) {
          reject(
            new Error(
              `Failed to parse JSON file: ${error instanceof Error ? error.message : 'Unknown error'}`
            )
          );
        }
      };

      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };

      reader.readAsText(file);
    });
  }

  /**
   * Merge imported books with existing books, avoiding duplicates by ID
   */
  static mergeBooks(existingBooks: Book[], importedBooks: Book[]): Book[] {
    const existingIds = new Set(existingBooks.map((b) => b.id));
    const newBooks = importedBooks.filter((b) => !existingIds.has(b.id));
    return [...existingBooks, ...newBooks];
  }
}
