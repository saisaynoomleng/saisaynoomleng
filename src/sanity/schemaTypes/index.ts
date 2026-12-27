import type { SchemaTypeDefinition } from 'sanity';
import { blogType } from './documents/blog.type';
import { blogCategoryType } from './documents/blog-category.type';
import { blogTagType } from './documents/blog-tag.type';
import { experienceType } from './documents/experience.type';
import { projectType } from './documents/project.type';
import { projectCategoryType } from './documents/project-category.type';
import { projectTagType } from './documents/project-tag.type';
import { techStackType } from './documents/tech-stack.type';
import {
  blockContent,
  imageWithAlt,
  navLink,
  seo,
  socialLink,
} from './share.type';
import { aboutMeType } from './singletons/about-me.type';
import { siteSettingsType } from './singletons/siteSettings.type';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // share types
    imageWithAlt,
    blockContent,
    seo,
    socialLink,
    navLink,

    // singletons
    siteSettingsType,
    aboutMeType,

    // documents
    techStackType,
    experienceType,
    projectCategoryType,
    projectTagType,
    projectType,
    blogCategoryType,
    blogTagType,
    blogType,
  ],
};
