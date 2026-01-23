import type { SortOption } from '@/types';
import { Input } from './ui/Input';

interface FilterSortProps {
  filterQuery: string;
  onFilterChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export function FilterSort({
  filterQuery,
  onFilterChange,
  sortBy,
  onSortChange,
}: FilterSortProps) {
  return (
    <div className="flex gap-3 flex-wrap items-center">
      <div className="flex-1 min-w-[200px]">
        <Input
          type="text"
          value={filterQuery}
          onChange={(e) => onFilterChange(e.target.value)}
          placeholder="Filter by title, author, ISBN..."
        />
      </div>
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        className="border border-dark-border rounded-lg px-4 py-2 bg-dark-card text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="dateAdded">Sort by: Date Added (Newest)</option>
        <option value="title">Sort by: Title (A-Z)</option>
        <option value="author">Sort by: Author (A-Z)</option>
      </select>
    </div>
  );
}
