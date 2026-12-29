import {
  ALL_BLOGS_QUERY_DESC_RESULT,
  ALL_PROJECTS_QUERY_RESULT,
} from '@/sanity/types';

export const mockProject = {
  category: 'Learning',
  excerpt:
    'HaruBloom is an AI-powered English learning app built for Burmese speakers. Learners can practice English with Haru, their AI tutor, and turn everyday conversations into something they can keep learning from through Bloomlists, flashcards, and summaries.',
  imageAlt: 'HaruBloom App',
  imageUrl:
    'https://cdn.sanity.io/images/a9gf0xp7/production/fba23c3bc9410a073b900a03b02edefc88facf03-600x396.svg',
  name: 'HaruBloom',
  repoUrl: 'https://github.com/saisaynoomleng/HaruBloom',
  siteUrl: 'https://harubloom.space',
  slug: 'harubloom-project',
  tag: 'AI',
} as ALL_PROJECTS_QUERY_RESULT[number];

export const mockBlog = {
  category: 'Computer Science',
  excerpt:
    'Big O notation is used to describe the time or space complexity of algorithms. Big-O is a way to express an upper bound of an algorithm’s time or space complexity.\n',
  imageAlt: 'big o image',
  imageUrl:
    'https://cdn.sanity.io/images/a9gf0xp7/production/6bb90a2f5ed55c4abf3f30800de306808693e06c-801x401.webp',
  name: 'Algorithm analysis',
  publishedAt: '2026-12-29',
  slug: 'algorithm-analysis',
  tag: 'Analysis',
} as ALL_BLOGS_QUERY_DESC_RESULT[number];
