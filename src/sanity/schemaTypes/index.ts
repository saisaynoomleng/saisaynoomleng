import { type SchemaTypeDefinition } from 'sanity';
import {
  blockContent,
  imageWithAlt,
  navLink,
  seo,
  socialLink,
} from './share.type';
import { siteSettingsType } from './singletons/siteSettings.type';
import { aboutMeType } from './singletons/about-me.type';
import { techStackType } from './documents/tech-stack.type';
import { experienceType } from './documents/experience.type';
import { projectCategoryType } from './documents/project-category.type';
import { projectTagType } from './documents/project-tag.type';
import { blogCategoryType } from './documents/blog-category.type';
import { blogTagType } from './documents/blog-tag.type';
import { projectType } from './documents/project.type';
import { blogType } from './documents/blog.type';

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
