import { GiNewspaper } from 'react-icons/gi';
import { defineField, defineType } from 'sanity';
import { formatDateUS, toTitleCase } from '@/lib/utils';

export const blogType = defineType({
  name: 'blog',
  icon: GiNewspaper,
  type: 'document',
  fieldsets: [
    { title: 'References', name: 'reference', options: { columns: 2 } },
  ],
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'publishedAt',
      type: 'date',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'minRead',
      type: 'number',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tag',
      type: 'reference',
      to: [{ type: 'blogTag' }],
      fieldset: 'reference',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      type: 'reference',
      to: [{ type: 'blogCategory' }],
      fieldset: 'reference',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'imageUrl',
      type: 'imageWithAlt',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'seo',
      type: 'seo',
      validation: (r) => r.required(),
    }),
  ],
  orderings: [
    {
      title: 'Published Date, Latest',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
    {
      title: 'Published Date, Oldest',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      name: 'name',
      publishedAt: 'publishedAt',
      min: 'minRead',
      image: 'imageUrl',
    },
    prepare({ name, publishedAt, min, image }) {
      const formatName = name ? toTitleCase(name) : 'Name not provided';
      const date = publishedAt ? formatDateUS(publishedAt) : 'No Publish date';

      return {
        title: formatName,
        subtitle: `Published: ${date}, Duration: ${min} minutes`,
        media: image ?? GiNewspaper,
      };
    },
  },
});
