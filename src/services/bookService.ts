import type { Book, BookFormData } from '@/types';

export class BookService {
  /**
   * Create a new book from form data
   */
  static createBook(formData: BookFormData): Book {
    return {
      id: crypto.randomUUID(),
      isbn: formData.isbn || null,
      title: formData.title,
      author: formData.author,
      publisher: formData.publisher || null,
      publishedDate: formData.publishedDate || null,
      description: formData.description || null,
      coverImage: null,
      pageCount: formData.pageCount || null,
      categories: null,
      read: formData.read || false,
      location: formData.location || '',
      addedDate: new Date().toISOString(),
    };
  }

  /**
   * Create a book from search result
   */
  static createBookFromSearch(result: {
    isbn: string | null;
    title: string;
    authors: string[];
    publisher: string | null;
    publishedDate: string | null;
    description: string | null;
    thumbnail: string | null;
    pageCount: number | null;
    categories: string[] | null;
  }): Book {
    return {
      id: crypto.randomUUID(),
      isbn: result.isbn,
      title: result.title,
      author: result.authors.join(', '),
      publisher: result.publisher,
      publishedDate: result.publishedDate,
      description: result.description,
      coverImage: result.thumbnail,
      pageCount: result.pageCount,
      categories: result.categories,
      read: false,
      location: '',
      addedDate: new Date().toISOString(),
    };
  }

  /**
   * Validate book data
   */
  static validateBook(book: Partial<BookFormData>): boolean {
    return !!(book.title && book.title.trim() && book.author && book.author.trim());
  }

  /**
   * Filter books by query
   */
  static filterBooks(books: Book[], query: string): Book[] {
    if (!query.trim()) {
      return books;
    }

    const lowerQuery = query.toLowerCase();
    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(lowerQuery) ||
        book.author.toLowerCase().includes(lowerQuery) ||
        (book.isbn && book.isbn.toLowerCase().includes(lowerQuery)) ||
        (book.publisher && book.publisher.toLowerCase().includes(lowerQuery))
    );
  }

  /**
   * Sort books by specified field
   */
  static sortBooks(books: Book[], sortBy: 'title' | 'author' | 'dateAdded'): Book[] {
    const sorted = [...books];

    switch (sortBy) {
      case 'title':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'author':
        return sorted.sort((a, b) => a.author.localeCompare(b.author));
      case 'dateAdded':
        return sorted.sort(
          (a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()
        );
      default:
        return sorted;
    }
  }
}
