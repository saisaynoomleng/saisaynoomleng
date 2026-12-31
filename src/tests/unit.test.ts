import { describe, expect, it } from 'vitest';
import {
  formatDateUS,
  prefixNumber,
  replaceUnderscore,
  sanitySlugifier,
  toTitleCase,
} from '@/lib/utils';

describe('toTitleCase', () => {
  it('should capitalize every word in a string', () => {
    expect(toTitleCase('hello world')).toBe('Hello World');
    expect(toTitleCase('        hello             world    ')).toBe(
      'Hello World',
    );
  });
});

describe('formatDateUS', () => {
  it('should format Date into US Date string', () => {
    expect(formatDateUS('2026-12-27')).toBe('Dec 26, 2026');
    expect(formatDateUS('12/27/2026')).toBe('Dec 27, 2026');
  });
});

describe('sanitySlugifier', () => {
  it('should slugify a string into URL friendly slug', () => {
    expect(sanitySlugifier('Hello World')).toBe('hello-world');
    expect(sanitySlugifier('Hello$World')).toBe('helloworld');
    expect(sanitySlugifier('Hello$W0rld')).toBe('hellow0rld');
    expect(sanitySlugifier('Hello------W0rld')).toBe('hello-w0rld');
  });
});

describe('prefixNumber', () => {
  it('should prefix a number with 00', () => {
    expect(prefixNumber(1)).toBe('001');
  });
});

describe('replaceUnderscore', () => {
  it('should replace underscore with space', () => {
    expect(replaceUnderscore({ input: 'hello_world' })).toBe('hello world');
    expect(replaceUnderscore({ input: 'nice_to_meet-You' })).toBe(
      'nice to meet-You',
    );
  });
});
