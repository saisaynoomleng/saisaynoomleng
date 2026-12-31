import { BiSolidSchool } from 'react-icons/bi';
import { IoSchoolSharp } from 'react-icons/io5';
import { MdOutlineRule } from 'react-icons/md';
import { RiRobot2Line } from 'react-icons/ri';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { toTitleCase } from '@/lib/utils';
import { PiSteps, PiSuitcase } from 'react-icons/pi';

export const aboutMeType = defineType({
  name: 'about-me',
  type: 'document',
  icon: RiRobot2Line,
  fields: [
    defineField({
      name: 'educations',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          icon: IoSchoolSharp,
          fields: [
            defineField({
              name: 'name',
              type: 'string',
              description: 'School name',
            }),
            defineField({
              name: 'degree',
              type: 'string',
            }),
            defineField({
              name: 'isBreak',
              type: 'boolean',
              initialValue: false,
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
              name: 'location',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              name: 'name',
              degeree: 'degree',
            },
            prepare({ name, degeree }) {
              const formatName = name ? toTitleCase(name) : 'No School name';
              const formatDegree = degeree
                ? toTitleCase(degeree)
                : 'No degree provided';

              return {
                title: formatName,
                subtitle: formatDegree,
                media: IoSchoolSharp,
              };
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'testimonials',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              type: 'string',
            }),
            defineField({
              name: 'role',
              type: 'string',
            }),
            defineField({
              name: 'organization',
              type: 'string',
            }),
            defineField({
              name: 'body',
              type: 'text',
            }),
          ],
          preview: {
            select: {
              name: 'name',
              role: 'role',
              organization: 'organizaton',
            },
            prepare({ name, role, organization }) {
              const formatName = name ? toTitleCase(name) : 'Name not provided';
              const formatRole = role ? toTitleCase(role) : 'Role not provided';
              const formatOrg = organization
                ? toTitleCase(organization)
                : 'Organization name not provided';

              return {
                title: `${formatName}(${formatRole})`,
                subtitle: `Organization: ${organization}`,
                media: BiSolidSchool,
              };
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'principles',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'prefix',
              type: 'number',
            }),
            defineField({
              name: 'title',
              type: 'text',
            }),
            defineField({
              name: 'body',
              type: 'text',
            }),
          ],
          preview: {
            select: {
              name: 'title',
              prefix: 'prefix',
            },
            prepare({ name, prefix }) {
              const formatName = name
                ? toTitleCase(name)
                : 'Principle title not provided';
              const formatPrefix = prefix && String(prefix).padStart(3, '00');

              return {
                title: `${formatPrefix}. ${formatName}`,
                media: MdOutlineRule,
              };
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'body',
      type: 'blockContent',
    }),

    defineField({
      name: 'resumeBio',
      type: 'blockContent',
    }),

    defineField({
      name: 'philosophy',
      type: 'blockContent',
    }),

    defineField({
      name: 'info',
      type: 'object',
      fields: [
        defineField({
          name: 'city',
          type: 'string',
        }),
        defineField({
          name: 'state',
          type: 'string',
        }),
        defineField({
          name: 'country',
          type: 'string',
        }),
        defineField({
          name: 'availability',
          type: 'string',
          options: {
            list: [
              {
                title: 'Open to opportunities',
                value: 'open_to_opportunities',
              },
              {
                title: 'Open to conversations',
                value: 'open_to_conversations',
              },
            ],
          },
        }),
        defineField({
          name: 'setup',
          type: 'array',
          of: [{ type: 'string' }],
          options: {
            list: [
              { title: 'On Locaton', value: 'on_location' },
              { title: 'Remote', value: 'remote' },
              { title: 'Hybrid', value: 'hybrid' },
            ],
            layout: 'list',
          },
        }),
      ],
    }),

    defineField({
      name: 'currentRoles',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              type: 'string',
            }),
            defineField({
              name: 'desc',
              type: 'text',
            }),
          ],
          preview: {
            select: {
              name: 'name',
            },
            prepare({ name }) {
              const formatName = name
                ? toTitleCase(name)
                : 'Role name not provided';

              return {
                title: formatName,
                media: PiSuitcase,
              };
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'developmentFlow',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
            }),
            defineField({
              name: 'desc',
              type: 'text',
            }),
            defineField({
              name: 'prefix',
              type: 'number',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              prefix: 'prefix',
            },
            prepare({ title, prefix }) {
              const formatTitle = title
                ? toTitleCase(title)
                : 'No development flow title provided';

              return {
                title: formatTitle,
                subtitle: `${String(prefix).padStart(3, '00')}`,
                media: PiSteps,
              };
            },
          },
        }),
      ],
    }),
  ],

  preview: {
    prepare() {
      return {
        title: 'Sai Say Noom Leng',
        subtitle: `Fullstack & AI engineer`,
      };
    },
  },
});
