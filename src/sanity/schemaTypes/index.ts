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
  ],
};
