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
          <Book className="w-10 h-10 text-blue-500" />
          <h1 className="text-4xl font-bold text-dark-text-primary">
            My Book Collection
          </h1>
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
          <label className="inline-block cursor-pointer">
            <input type="file" accept=".json" onChange={onImport} className="hidden" />
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg transition bg-purple-600 hover:bg-purple-700 text-white">
              <Upload className="w-5 h-5" />
              Import JSON
            </span>
          </label>
          <Button variant="success" onClick={onExport} disabled={bookCount === 0}>
            <div className="flex items-center gap-2">
              <Download className="w-5 h-5" />
              Export JSON
            </div>
          </Button>
        </div>
      </div>
      <p className="text-dark-text-secondary">
        {bookCount} {pluralize(bookCount, 'book')} in collection
      </p>
    </header>
  );
}
