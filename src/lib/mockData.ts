import { fn } from 'storybook/test';
import type {
  ALL_BLOGS_QUERY_DESC_RESULT,
  ALL_PROJECTS_QUERY_RESULT,
  HOME_PAGE_QUERY_RESULT,
  NAVIGATION_QUERY_RESULT,
  PROTOCOLS_PAGE_QUERY_RESULT,
} from '@/sanity/types';

export const mockFormAction = fn(async () => ({
  success: true as const,
  message: 'Submitted',
}));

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

export const mockExperience = {
  _id: '332979d4-21a5-403a-a15c-d3874b1a1e5e',
  details: [
    'Spent nearly eight years working in editorial photography, documenting stories, people, and events. ',
    'Developed a strong eye for detail, visual storytelling, creative thinking, and problem-solving in demanding environments.',
  ],
  name: 'VISUAL MEDIA',
  organization: 'GreenMile Production',
  role: 'Editorial Photographer',
  startedAt: '2016-12-25',
} as NonNullable<NonNullable<HOME_PAGE_QUERY_RESULT>['experiences']>[number];

export const mockNavigation = {
  logoAlt: 'primary logo',
  logoURL:
    'https://cdn.sanity.io/images/a9gf0xp7/production/0a3eaec4340b51e23e6df3f503ce4f2b276933f6-213x30.svg',
  mobileLogoAlt: 'Secondary logo',
  mobileLogoUrl:
    'https://cdn.sanity.io/images/a9gf0xp7/production/0e9537c2c819ac9f0da14aad611c0487c365ac5f-36x45.svg',
  navigations: [
    {
      _key: 'ab4a4e87514c',
      href: '/identity',
      label: 'Identity',
    },
    {
      _key: '476ec2686cde',
      href: '/deployments',
      label: 'deployments',
    },
    {
      _key: '3bfdd5e85ce2',
      href: '/protocols',
      label: 'Protocols',
    },
    {
      _key: '5f2afe700d03',
      href: '/logs',
      label: 'Logs',
    },
    {
      _key: '6141d34d6a1d',
      href: '/credential',
      label: 'Credential',
    },
    {
      _key: '48176fb013c7',
      href: '/uplink',
      label: 'Uplink',
    },
  ],
} as NonNullable<NAVIGATION_QUERY_RESULT>;

export const mockFlow = {
  _key: '9cddc586e779',
  desc: 'Use Playwright for end-to-end testing.',
  prefix: 7,
  title: 'Test real user journeys',
} as NonNullable<NonNullable<PROTOCOLS_PAGE_QUERY_RESULT>['flows']>[number];
