/**
 * Format a date string to a more readable format
 */
export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
}

/**
 * Strip HTML tags from a string
 */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

/**
 * Truncate text to a specified length
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength).trim() + '...';
}

/**
 * Format ISBN for display
 */
export function formatIsbn(isbn: string): string {
  // Remove any existing hyphens
  const clean = isbn.replace(/[-\s]/g, '');
  
  // Format ISBN-13
  if (clean.length === 13) {
    return `${clean.substring(0, 3)}-${clean.substring(3, 4)}-${clean.substring(4, 9)}-${clean.substring(9, 12)}-${clean.substring(12)}`;
  }
  
  // Format ISBN-10
  if (clean.length === 10) {
    return `${clean.substring(0, 1)}-${clean.substring(1, 6)}-${clean.substring(6, 9)}-${clean.substring(9)}`;
  }
  
  return isbn;
}

/**
 * Get plural form of a word based on count
 */
export function pluralize(count: number, singular: string, plural?: string): string {
  if (count === 1) {
    return singular;
  }
  return plural || `${singular}s`;
}