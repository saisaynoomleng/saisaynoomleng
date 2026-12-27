import { RiRobot2Line } from 'react-icons/ri';
import { defineArrayMember, defineField, defineType } from 'sanity';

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
          ],
        }),
      ],
    }),

    defineField({
      name: 'testimonials',
      type: 'array',
      of: [
        {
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
        },
      ],
    }),

    defineField({
      name: 'principles',
      type: 'array',
      of: [
        {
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
        },
      ],
    }),

    defineField({
      name: 'body',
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
      ],
    }),

    defineField({
      name: 'currentRoles',
      type: 'array',
      of: [{ type: 'string' }],
    }),
  ],
});
