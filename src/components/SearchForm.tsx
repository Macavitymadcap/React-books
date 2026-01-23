import type { SearchType, SearchResult } from '@/types';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Search, Loader2 } from './icons/Icons';
import { SearchResults } from './SearchResults';
import { useBookSearch } from '@/hooks/useBookSearch';

interface SearchFormProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBook: (result: SearchResult) => void;
}

export function SearchForm({ isOpen, onClose, onAddBook }: SearchFormProps) {
  const {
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
  } = useBookSearch();

  const handleClose = () => {
    clearSearch();
    onClose();
  };

  const handleAddBook = (result: SearchResult) => {
    if (typeof onAddBook === 'function') {
      onAddBook(result);
      handleClose();
    } else {
      console.error('onAddBook is not a function', onAddBook);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isSearching && query.trim()) {
      search();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Search for Books" maxWidth="4xl">
      <div className="mb-4">
        <div className="flex gap-2 mb-3 flex-wrap">
          <select
            value={searchType}
            onChange={(e) => setSearchType(e.target.value as SearchType)}
            className="border border-dark-border rounded-lg px-3 py-2 bg-dark-card text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="title">Title</option>
            <option value="author">Author</option>
            <option value="isbn">ISBN</option>
          </select>
          <div className="flex-1 min-w-[200px]">
            <Input
              type={searchType === 'isbn' ? 'text' : 'text'}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={`Search by ${searchType}...`}
            />
          </div>
          <Button
            variant="secondary"
            onClick={search}
            disabled={isSearching || !query.trim()}
          >
            <div className="flex items-center gap-2">
              {isSearching ? (
                <>
                  <Loader2 className="w-5 h-5" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Search
                </>
              )}
            </div>
          </Button>
        </div>

        {status && (
          <div className="bg-blue-900/50 border border-blue-700 text-blue-300 px-4 py-2 rounded-lg mb-3">
            {status}
          </div>
        )}

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-2 rounded-lg mb-3">
            {error}
          </div>
        )}
      </div>

      <SearchResults results={results} onAddBook={handleAddBook} />
    </Modal>
  );
}
