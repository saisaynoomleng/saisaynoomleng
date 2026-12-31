export { cn } from 'cn';

/**
 * Captalize every word in a sentence
 * @param input string
 * @returns string
 * @example toTitleCase('hello'); // 'Hello';
 */
export const toTitleCase = (input: string): string => {
  return input
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((w) => w.slice(0, 1).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
};

/**
 * Format a Date into readable US Date string
 * @param date Date | striing
 * @returns string
 * @example formatDateUS('2026-12-27'); // 27 Dec, 2026
 */
export const formatDateUS = (date: Date | string) => {
  const parsedDate = new Date(date);

  if (!parsedDate.getTime()) {
    return 'Not a valid date';
  }

  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsedDate);
};

/**
 * Format a Date into readable US Date string
 * @param date Date | striing
 * @returns string
 * @example formatDateUS('2026-12-27'); // 27 Dec, 2026
 */
export const formatDateUSMonth = (date: Date | string) => {
  const parsedDate = new Date(date);

  if (!parsedDate.getTime()) {
    return 'Not a valid date';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(parsedDate);
};

/**
 * Convert a string into URL friendly slug
 * @param input string
 * @returns string
 * @example santySlugifier('Hello World'); // 'hello-world'
 */
export const sanitySlugifier = (input: string): string => {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^\w\d\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 200);
};

/**
 * Prefix double zeros at the start of the number
 * @param input number
 * @param pad number
 * @returns string
 * @example prefixNumber(1); // '001';
 */
export const prefixNumber = (input: number, pad: number = 3): string => {
  return String(input).padStart(pad, '00');
};

/**
 * Replace underscore in a string with replacement, default to whitespace(' ')
 * @param input string
 * @param replacement string
 * @returns string
 * @example repalceUnderscore('hello_world').toBe('hello world')
 */
export const replaceUnderscore = ({
  input,
  replacement = ' ',
}: {
  input: string;
  replacement?: string;
}) => {
  return input.replace(/_+/g, replacement);
};
