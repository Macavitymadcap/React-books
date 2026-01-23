export type SearchType = 'title' | 'author' | 'isbn';

export type SortOption = 'dateAdded' | 'title' | 'author';

export interface GoogleBookVolume {
  volumeInfo: {
    title?: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    description?: string;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    pageCount?: number;
    categories?: string[];
    industryIdentifiers?: Array<{
      type: string;
      identifier: string;
    }>;
  };
}

export interface SearchResult {
  isbn: string | null;
  title: string;
  authors: string[];
  publisher: string | null;
  publishedDate: string | null;
  description: string | null;
  thumbnail: string | null;
  pageCount: number | null;
  categories: string[] | null;
}

