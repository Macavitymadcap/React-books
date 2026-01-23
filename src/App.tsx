import { useState } from 'react';
import type { Book } from '@/types';
import { useBooks } from '@/hooks/useBooks';
import { useFilterSort } from '@/hooks/useFilterSort';
import { ExportService } from '@/services/exportService';
import { BookService } from '@/services/bookService';
import { Header } from '@/components/Header';
import { FilterSort } from '@/components/FilterSort';
import { BookGrid } from '@/components/BookGrid';
import { SearchForm } from '@/components/SearchForm';
import { ManualBookForm } from '@/components/ManualBookForm';
import { EditBookForm } from '@/components/EditBookForm';
import { EmptyState } from '@/components/EmptyState';
import { Book as BookIcon, Search } from '@/components/icons/Icons';
import { Button } from '@/components/ui/Button';

function App() {
  const { books, addBook, updateBook, deleteBook, importBooks, setBooks } = useBooks();
  const { filterQuery, setFilterQuery, sortBy, setSortBy, filteredAndSortedBooks } =
    useFilterSort(books);

  const [showSearchForm, setShowSearchForm] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const handleExport = () => {
    ExportService.exportToJSON(books);
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const importedBooks = await ExportService.importFromJSON(file);
      const newBooksCount = importBooks(importedBooks);
      alert(`Successfully imported ${newBooksCount} new books!`);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to import books');
    }

    // Reset the input
    event.target.value = '';
  };

  // Handler for adding books from search - creates full Book object with cover image
  const handleAddBookFromSearch = (result: {
    isbn: string | null;
    title: string;
    authors: string[];
    publisher: string | null;
    publishedDate: string | null;
    description: string | null;
    thumbnail: string | null;
    pageCount: number | null;
    categories: string[] | null;
  }) => {
    console.log('Adding book from search:', result);
    
    // Create a complete Book object with all fields including thumbnail
    const newBook: Book = {
      id: crypto.randomUUID(),
      isbn: result.isbn,
      title: result.title,
      author: result.authors.join(', '),
      publisher: result.publisher,
      publishedDate: result.publishedDate,
      description: result.description,
      coverImage: result.thumbnail, // This is the important part!
      pageCount: result.pageCount,
      categories: result.categories,
      read: false,
      location: '',
      addedDate: new Date().toISOString(),
    };
    
    // Add directly to books array
    setBooks([...books, newBook]);
    setShowSearchForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-6">
      <div className="max-w-7xl mx-auto">
        <Header
          bookCount={books.length}
          onSearchClick={() => setShowSearchForm(true)}
          onAddClick={() => setShowAddForm(true)}
          onExport={handleExport}
          onImport={handleImport}
        />

        {books.length > 0 && (
          <div className="mb-6">
            <FilterSort
              filterQuery={filterQuery}
              onFilterChange={setFilterQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </div>
        )}

        <SearchForm
          isOpen={showSearchForm}
          onClose={() => setShowSearchForm(false)}
          onAddBook={handleAddBookFromSearch}
        />

        <ManualBookForm
          isOpen={showAddForm}
          onClose={() => setShowAddForm(false)}
          onSave={addBook}
        />

        <EditBookForm
          book={editingBook}
          isOpen={!!editingBook}
          onClose={() => setEditingBook(null)}
          onSave={updateBook}
        />

        {filteredAndSortedBooks.length > 0 ? (
          <BookGrid
            books={filteredAndSortedBooks}
            onEdit={setEditingBook}
            onDelete={deleteBook}
          />
        ) : books.length > 0 ? (
          <EmptyState
            icon={<Search className="w-24 h-24 text-amber-300" />}
            title="No books match your filter"
            description="Try adjusting your search terms"
            action={
              <Button onClick={() => setFilterQuery('')}>Clear Filter</Button>
            }
          />
        ) : (
          <EmptyState
            icon={<BookIcon className="w-24 h-24 text-amber-300" />}
            title="No books yet"
            description="Start building your collection by searching or adding books manually"
          />
        )}
      </div>
    </div>
  );
}

export default App;