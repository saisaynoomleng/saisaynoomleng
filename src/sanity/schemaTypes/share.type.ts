import { defineArrayMember, defineField, defineType } from 'sanity';
import { MdFormatBold } from 'react-icons/md';
import { ImListNumbered } from 'react-icons/im';
import { HiMiniListBullet } from 'react-icons/hi2';

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  type: 'image',
  options: {
    hotspot: true,
  },
  fields: [
    defineField({
      name: 'alt',
      type: 'string',
      validation: (rule) =>
        rule.required().info(`Alternative text is required for accessibility.`),
    }),
  ],
});

export const blockContent = defineType({
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'imageWithAlt',
    }),
    defineArrayMember({
      type: 'block',
      marks: {
        decorators: [
          { title: 'B', value: 'strong', icon: MdFormatBold },
          { title: 'Emphasis', value: 'em' },
        ],
      },
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H1', value: 'h1' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'H5', value: 'h5' },
        { title: 'H6', value: 'h6' },
      ],
      lists: [
        { title: 'Numbered', value: 'number', icon: ImListNumbered },
        { title: 'Bullet', value: 'bullet', icon: HiMiniListBullet },
      ],
    }),
  ],
});
