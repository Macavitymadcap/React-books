import type { Book } from '@/types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Book as BookIcon, Check, MapPin } from './icons/Icons';
import { stripHtml } from '@/utils/formatters';

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
}

export function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this book?')) {
      onDelete(book.id);
    }
  };

  return (
    <Card>
      <div className="w-full h-32 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center overflow-hidden">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <BookIcon className="w-12 h-12 text-slate-500 opacity-50" />
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-dark-text-primary mb-1 line-clamp-2">
          {book.title}
        </h3>
        <p className="text-dark-text-secondary mb-2">{book.author}</p>

        {book.read && (
          <span className="inline-flex items-center gap-1 bg-green-900/50 text-green-400 text-xs px-2 py-1 rounded mb-2 border border-green-800">
            <Check className="w-3 h-3" />
            Read
          </span>
        )}

        {book.location && (
          <p className="text-xs text-dark-text-muted mb-2 flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {book.location}
          </p>
        )}

        {book.isbn && (
          <p className="text-xs text-dark-text-muted mb-2">ISBN: {book.isbn}</p>
        )}

        {book.description && (
          <p className="text-sm text-dark-text-secondary line-clamp-3 mb-3">
            {stripHtml(book.description)}
          </p>
        )}

        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => onEdit(book)}
            className="flex-1 text-sm"
          >
            Edit
          </Button>
          <Button variant="danger" onClick={handleDelete} className="flex-1 text-sm">
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
}
