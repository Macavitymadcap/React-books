import { useState, useMemo } from 'react';
import type { Book, SortOption } from '@/types';
import { BookService } from '@/services/bookService';

export function useFilterSort(books: Book[]) {
  const [filterQuery, setFilterQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('dateAdded');

  /**
   * Get filtered and sorted books
   */
  const filteredAndSortedBooks = useMemo(() => {
    let result = books;

    // Apply filter
    if (filterQuery.trim()) {
      result = BookService.filterBooks(result, filterQuery);
    }

    // Apply sort
    result = BookService.sortBooks(result, sortBy);

    return result;
  }, [books, filterQuery, sortBy]);

  return {
    filterQuery,
    setFilterQuery,
    sortBy,
    setSortBy,
    filteredAndSortedBooks,
  };
}
