import { useState } from 'react';
import type { SearchType, SearchResult } from '@/types';
import { GoogleBooksService } from '@/services/googleBooksService';

export function useBookSearch() {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<SearchType>('title');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  /**
   * Perform book search
   */
  const search = async () => {
    if (!query.trim()) {
      setError('Please enter a search term');
      return;
    }

    setIsSearching(true);
    setResults([]);
    setError('');
    setStatus('Searching for books...');

    try {
      setStatus('Fetching book data...');
      const searchResults = await GoogleBooksService.search(query, searchType);

      setStatus('Processing results...');
      
      if (searchResults.length > 0) {
        setResults(searchResults);
        setStatus('');
      } else {
        setError('No books found. Try a different search term.');
        setStatus('');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(`Search failed: ${errorMessage}`);
      setStatus('');
    } finally {
      setIsSearching(false);
    }
  };

  /**
   * Clear search results and reset state
   */
  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setError('');
    setStatus('');
  };

  return {
    query,
    setQuery,
    searchType,
    setSearchType,
    results,
    isSearching,
    status,
    error,
    search,
    clearSearch,
  };
}