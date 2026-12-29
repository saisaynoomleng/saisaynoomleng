import { ALL_PROJECTS_QUERY_RESULT } from '@/sanity/types';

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
