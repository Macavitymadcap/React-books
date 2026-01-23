/**
 * Validate ISBN-10 checksum
 */
function validateIsbn10(isbn: string): boolean {
  const digits = isbn.replace(/[-\s]/g, '');
  if (digits.length !== 10) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const digit = parseInt(digits[i]);
    if (isNaN(digit)) return false;
    sum += digit * (10 - i);
  }

  const lastChar = digits[9].toUpperCase();
  const checkDigit = lastChar === 'X' ? 10 : parseInt(lastChar);
  if (isNaN(checkDigit)) return false;

  sum += checkDigit;
  return sum % 11 === 0;
}

/**
 * Validate ISBN-13 checksum
 */
function validateIsbn13(isbn: string): boolean {
  const digits = isbn.replace(/[-\s]/g, '');
  if (digits.length !== 13) return false;

  let sum = 0;
  for (let i = 0; i < 13; i++) {
    const digit = parseInt(digits[i]);
    if (isNaN(digit)) return false;
    sum += digit * (i % 2 === 0 ? 1 : 3);
  }

  return sum % 10 === 0;
}

/**
 * Validate ISBN (10 or 13)
 */
export function validateIsbn(isbn: string): boolean {
  const clean = isbn.replace(/[-\s]/g, '');
  
  if (clean.length === 10) {
    return validateIsbn10(isbn);
  }
  
  if (clean.length === 13) {
    return validateIsbn13(isbn);
  }
  
  return false;
}

/**
 * Validate required string field
 */
export function validateRequired(value: string): boolean {
  return value.trim().length > 0;
}

/**
 * Validate year format (4 digits)
 */
export function validateYear(year: string): boolean {
  const yearNum = parseInt(year);
  const currentYear = new Date().getFullYear();
  return !isNaN(yearNum) && yearNum >= 1000 && yearNum <= currentYear + 5;
}

/**
 * Validate page count (positive integer)
 */
export function validatePageCount(pageCount: number): boolean {
  return Number.isInteger(pageCount) && pageCount > 0;
}