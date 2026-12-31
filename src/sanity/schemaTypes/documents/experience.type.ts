import { PiSuitcase } from 'react-icons/pi';
import { defineField, defineType } from 'sanity';
import { formatDateUS, toTitleCase } from '@/lib/utils';

export const experienceType = defineType({
  name: 'experience',
  icon: PiSuitcase,
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      validation: (r) => r.required(),
      options: {
        source: (doc) => `${doc.name}-experience`,
      },
    }),
    defineField({
      name: 'techRelated',
      type: 'boolean',
    }),
    defineField({
      name: 'role',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'organization',
      type: 'string',
    }),
    defineField({
      name: 'startedAt',
      type: 'date',
    }),
    defineField({
      name: 'endedAt',
      type: 'date',
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (r) => r.required(),
    }),
  ],
  orderings: [
    {
      title: 'Started Date, Latest',
      name: 'startedAtDesc',
      by: [{ field: 'startedAt', direction: 'desc' }],
    },
    {
      title: 'Started Date, Oldest',
      name: 'startedAtDesc',
      by: [{ field: 'startedAt', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      name: 'name',
      organization: 'organization',
      role: 'role',
      date: 'startedAt',
    },
    prepare({ name, organization, role, date }) {
      const formatName = name ? toTitleCase(name) : 'Name not provided';
      const formatOrganization = organization
        ? toTitleCase(organization)
        : 'Organization not provided';
      const formatRole = role ? toTitleCase(role) : 'Role not provided';
      const formatStart = date ? formatDateUS(date) : 'Start Date not provided';

      return {
        title: `Name: ${formatName}(${formatRole})`,
        subtitle: `Date: ${formatStart} | Organization: ${formatOrganization} `,
      };
    },
  },
});
