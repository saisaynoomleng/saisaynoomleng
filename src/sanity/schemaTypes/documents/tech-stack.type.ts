import { FaLinux } from 'react-icons/fa';
import { defineField, defineType } from 'sanity';
import { toTitleCase } from '@/lib/utils';

export const techStackType = defineType({
  name: 'techStack',
  icon: FaLinux,
  type: 'document',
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
        source: (doc) => `${doc.name}-tech-stack`,
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'stacks',
      type: 'array',
      of: [{ type: 'string', validation: (r) => r.required() }],
    }),
    defineField({
      name: 'prefix',
      type: 'number',
      validation: (r) => r.required(),
    }),
  ],
  orderings: [
    {
      title: 'Prefix Desc',
      name: 'prefixDesc',
      by: [{ field: 'prefix', direction: 'desc' }],
    },
    {
      title: 'Prefix Asc',
      name: 'prefixAsc',
      by: [{ field: 'prefix', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      name: 'name',
      prefix: 'prefix',
    },
    prepare({ name, prefix }) {
      const formatName = name ? toTitleCase(name) : 'Name not provided';
      const formatPrefix = prefix
        ? String(prefix).padStart(3, '00')
        : 'No prefix';

      return {
        title: formatName,
        subtitle: `Prefix: ${formatPrefix}`,
        media: FaLinux,
      };
    },
  },
});
