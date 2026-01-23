import { Book, Search, Plus, Download, Upload } from './icons/Icons';
import { Button } from './ui/Button';
import { pluralize } from '@/utils/formatters';

interface HeaderProps {
  bookCount: number;
  onSearchClick: () => void;
  onAddClick: () => void;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Header({
  bookCount,
  onSearchClick,
  onAddClick,
  onExport,
  onImport,
}: HeaderProps) {
  return (
    <header className="mb-8">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Book className="w-10 h-10 text-amber-700" />
          <h1 className="text-4xl font-bold text-amber-900">My Book Collection</h1>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="secondary" onClick={onSearchClick}>
            <div className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Search Books
            </div>
          </Button>
          <Button variant="primary" onClick={onAddClick}>
            <div className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add Manually
            </div>
          </Button>
          <label>
            <Button variant="purple" as="span">
              <div className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Import JSON
              </div>
            </Button>
            <input
              type="file"
              accept=".json"
              onChange={onImport}
              className="hidden"
            />
          </label>
          <Button
            variant="success"
            onClick={onExport}
            disabled={bookCount === 0}
          >
            <div className="flex items-center gap-2">
              <Download className="w-5 h-5" />
              Export JSON
            </div>
          </Button>
        </div>
      </div>
      <p className="text-amber-700">
        {bookCount} {pluralize(bookCount, 'book')} in collection
      </p>
    </header>
  );
}