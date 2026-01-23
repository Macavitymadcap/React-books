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
      <p className="text-center text-dark-text-muted py-8">
        No results found. Try a different search.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {results.map((result, index) => (
        <div
          key={index}
          className="border border-dark-border bg-dark-card rounded-lg p-4 hover:bg-slate-700 hover:border-slate-500 transition flex gap-4"
        >
          <div className="w-20 h-28 flex-shrink-0 bg-gradient-to-br from-slate-700 to-slate-800 rounded flex items-center justify-center overflow-hidden">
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
              <Book className="w-8 h-8 text-slate-500" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-dark-text-primary">{result.title}</h3>
            <p className="text-dark-text-secondary">{result.authors.join(', ')}</p>
            {result.publishedDate && (
              <p className="text-sm text-dark-text-muted">
                Published: {result.publishedDate}
              </p>
            )}
            {result.isbn && (
              <p className="text-sm text-dark-text-muted">ISBN: {result.isbn}</p>
            )}
            {result.description && (
              <p className="text-sm text-dark-text-secondary mt-2 line-clamp-2">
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
