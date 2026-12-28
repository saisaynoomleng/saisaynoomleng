import { HiMiniListBullet } from 'react-icons/hi2';
import { ImListNumbered } from 'react-icons/im';
import { MdFormatBold } from 'react-icons/md';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { CiLink } from 'react-icons/ci';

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

export const seo = defineType({
  name: 'seo',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      type: 'string',
    }),
    defineField({
      name: 'metaDescription',
      type: 'text',
    }),
    defineField({
      name: 'noIndex',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'ogIimage',
      type: 'imageWithAlt',
    }),
  ],
});

export const socialLink = defineType({
  name: 'socialLink',
  type: 'object',
  icon: CiLink,
  fields: [
    defineField({
      name: 'platform',
      type: 'string',
      options: {
        list: [
          { title: 'GitHub', value: 'git_hub' },
          { title: 'LinkedIn', value: 'linked_in' },
          { title: 'LeetCode', value: 'leet_code' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'url',
      type: 'url',
    }),
  ],
});

export const navLink = defineType({
  name: 'navLink',
  type: 'object',
  icon: CiLink,
  fields: [
    defineField({
      name: 'label',
      type: 'string',
    }),
    defineField({
      name: 'href',
      type: 'string',
    }),
    defineField({
      name: 'isButton',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isExternal',
      type: 'boolean',
      initialValue: false,
    }),
  ],
});
