export { cn } from 'cn';

export const toTitleCase = (input: string) => {
  return input
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((w) => w.slice(0, 1).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
};

export const formatDateUS = (date: Date | string) => {
  const parsedDate = new Date(date);

  if (!parsedDate.getTime()) {
    return 'Not a valid date';
  }

  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};
