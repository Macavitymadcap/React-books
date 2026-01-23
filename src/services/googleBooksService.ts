import type { GoogleBookVolume, SearchResult, SearchType } from '@/types/SearchTypes';

export class GoogleBooksService {
  private static readonly API_BASE = 'https://www.googleapis.com/books/v1/volumes';

  static async search(query: string, searchType: SearchType): Promise<SearchResult[]> {
    const searchQuery = this.buildSearchQuery(query, searchType);
    const url = `${this.API_BASE}?q=${encodeURIComponent(searchQuery)}&maxResults=10`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }

    const data = await response.json();

    if (!data.items || data.items.length === 0) {
      return [];
    }

    return data.items.map((item: GoogleBookVolume) => this.transformVolume(item));
  }

  private static buildSearchQuery(query: string, searchType: SearchType): string {
    switch (searchType) {
      case 'isbn':
        return `isbn:${query.replace(/[-\s]/g, '')}`;
      case 'title':
        return `intitle:${query}`;
      case 'author':
        return `inauthor:${query}`;
      default:
        return query;
    }
  }

  private static transformVolume(volume: GoogleBookVolume): SearchResult {
    const volumeInfo = volume.volumeInfo || {};
    const imageLinks = volumeInfo.imageLinks || {};

    let thumbnail = imageLinks.thumbnail || imageLinks.smallThumbnail || null;
    if (thumbnail) {
      thumbnail = thumbnail
        .replace('http://', 'https://')
        .replace('&edge=curl', '')
        .replace('zoom=1', 'zoom=2');
    }

    return {
      isbn:
        volumeInfo.industryIdentifiers?.find(
          (id) => id.type === 'ISBN_13' || id.type === 'ISBN_10'
        )?.identifier || null,
      title: volumeInfo.title || 'Unknown Title',
      authors: volumeInfo.authors || ['Unknown Author'],
      publisher: volumeInfo.publisher || null,
      publishedDate: volumeInfo.publishedDate || null,
      description: volumeInfo.description || null,
      thumbnail,
      pageCount: volumeInfo.pageCount || null,
      categories: volumeInfo.categories || null,
    };
  }
}
