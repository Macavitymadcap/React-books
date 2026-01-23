import type { SearchResult } from '@/types';
import { Book } from './icons/Icons';
import { Button } from './ui/Button';
import { stripHtml } from '@/utils/formatters';

interface SearchResultsProps {
  results: SearchResult[];
  onAddBook: (result: SearchResult) => void;
}

export function SearchResults({ results, onAddBook }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <p className="text-center text-gray-500 py-8">
        No results found. Try a different search.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {results.map((result, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 flex gap-4"
        >
          <div className="w-20 h-28 flex-shrink-0 bg-gradient-to-br from-gray-200 to-gray-300 rounded flex items-center justify-center overflow-hidden">
            {result.thumbnail ? (
              <img
                src={result.thumbnail}
                alt={result.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <Book className="w-8 h-8 text-gray-500" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-gray-900">{result.title}</h3>
            <p className="text-gray-600">{result.authors.join(', ')}</p>
            {result.publishedDate && (
              <p className="text-sm text-gray-500">
                Published: {result.publishedDate}
              </p>
            )}
            {result.isbn && (
              <p className="text-sm text-gray-500">ISBN: {result.isbn}</p>
            )}
            {result.description && (
              <p className="text-sm text-gray-700 mt-2 line-clamp-2">
                {stripHtml(result.description)}
              </p>
            )}
          </div>
          <Button
            variant="success"
            onClick={() => onAddBook(result)}
            className="h-fit flex-shrink-0"
          >
            Add
          </Button>
        </div>
      ))}
    </div>
  );
}