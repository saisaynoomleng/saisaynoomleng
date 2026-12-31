import { PiEngine } from 'react-icons/pi';
import { defineField, defineType } from 'sanity';
import { toTitleCase } from '@/lib/utils';

export const projectType = defineType({
  name: 'project',
  icon: PiEngine,
  type: 'document',
  fieldsets: [
    { name: 'reference', title: 'References', options: { columns: 2 } },
  ],
  groups: [
    { title: 'Metrics', name: 'metric' },
    { title: 'Contents', name: 'content' },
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
      validation: (r) => r.required(),
      options: {
        source: (doc) => `${doc.name}-project`,
      },
    }),
    defineField({
      name: 'prefix',
      type: 'number',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'isFeatured',
      type: 'boolean',
      initialValue: false,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'startedAt',
      type: 'date',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'endedAt',
      type: 'date',
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'stacks',
      type: 'array',
      of: [{ type: 'string', validation: (r) => r.required() }],
    }),
    defineField({
      name: 'imageUrl',
      type: 'imageWithAlt',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'repoUrl',
      type: 'url',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'siteUrl',
      type: 'url',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'role',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tag',
      type: 'reference',
      to: [{ type: 'projectTag' }],
      validation: (r) => r.required(),
      fieldset: 'reference',
    }),
    defineField({
      name: 'category',
      type: 'reference',
      to: [{ type: 'projectCategory' }],
      validation: (r) => r.required(),
      fieldset: 'reference',
    }),
    defineField({
      name: 'isAI',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'models',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'integratioins',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'isPrivate',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'totalCommit',
      type: 'number',
      group: 'metric',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'myCommit',
      type: 'number',
      group: 'metric',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'testCases',
      type: 'number',
      group: 'metric',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'coverage',
      type: 'number',
      group: 'metric',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'performance',
      type: 'number',
      group: 'metric',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'problem',
      type: 'blockContent',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'solution',
      type: 'blockContent',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'architecture',
      type: 'blockContent',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tradeOff',
      type: 'blockContent',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'nextVersion',
      type: 'blockContent',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'walkthrough',
      type: 'blockContent',
      group: 'content',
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
      title: 'StartedAt, Latest',
      name: 'startedAtDesc',
      by: [{ field: 'startedAt', direction: 'desc' }],
    },
    {
      title: 'StartedAt, Oldest',
      name: 'startedAtAsc',
      by: [{ field: 'startedAt', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      name: 'name',
      isAI: 'isAI',
      tag: 'tag.name',
      category: 'category.name',
      image: 'imageUrl',
    },
    prepare({ name, isAI, tag, category, image }) {
      const formatName = name ? toTitleCase(name) : 'Name not provided';
      const formatAI = isAI ? 'AI App' : 'Web App';
      const formatTag = tag ? toTitleCase(tag) : 'No tag';
      const formatCat = category ? toTitleCase(category) : 'No category';

      return {
        title: `${formatName}(${formatAI})`,
        subtitle: `Tag: ${formatTag}, Category: ${formatCat}`,
        media: image ?? PiEngine,
      };
    },
  },
});
