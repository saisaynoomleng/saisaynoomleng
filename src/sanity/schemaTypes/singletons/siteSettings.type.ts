import { MdOutlineSettings } from 'react-icons/md';
import { defineField, defineType } from 'sanity';

export const siteSettingsType = defineType({
  name: 'siteSettings',
  type: 'document',
  icon: MdOutlineSettings,
  groups: [
    { title: 'Branding', name: 'branding' },
    { title: 'Navigation', name: 'navigation' },
    { title: 'Footer', name: 'footer' },
  ],
  fields: [
    // branding
    defineField({
      name: 'siteName',
      type: 'string',
      validation: (r) => r.required(),
      group: 'branding',
    }),
    defineField({
      name: 'primaryLogo',
      type: 'imageWithAlt',
      group: 'branding',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'secondaryLogo',
      type: 'imageWithAlt',
      group: 'branding',
    }),
    defineField({
      name: 'seo',
      type: 'seo',
      validation: (r) => r.required(),
      group: 'branding',
    }),

    // navigation
    defineField({
      name: 'navigations',
      type: 'array',
      of: [{ type: 'navLink' }],
      validation: (r) => r.required(),
      group: 'navigation',
    }),

    // footer
    defineField({
      name: 'footerText',
      type: 'text',
      group: 'footer',
      validation: (r) => r.required(),
    }),
  ],
});
