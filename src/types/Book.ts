export interface Book {
  id: string;
  isbn: string | null;
  title: string;
  author: string;
  publisher: string | null;
  publishedDate: string | null;
  description: string | null;
  coverImage: string | null;
  pageCount: number | null;
  categories: string[] | null;
  read: boolean;
  location: string;
  addedDate: string;
}

export interface BookFormData {
  title: string;
  author: string;
  isbn?: string;
  publisher?: string;
  publishedDate?: string;
  description?: string;
  pageCount?: number;
  read?: boolean;
  location?: string;
}
