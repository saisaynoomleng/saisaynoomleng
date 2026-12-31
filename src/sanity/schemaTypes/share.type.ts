import { CiLink } from 'react-icons/ci';
import { FaExternalLinkSquareAlt } from 'react-icons/fa';
import { HiMiniListBullet } from 'react-icons/hi2';
import { ImListNumbered } from 'react-icons/im';
import {
  MdCodeOff,
  MdFormatBold,
  MdFormatItalic,
  MdOutlineDatasetLinked,
  MdOutlineFormatUnderlined,
  MdStrikethroughS,
} from 'react-icons/md';
import { PiHighlighterThin } from 'react-icons/pi';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { HighlightDecorator } from '../components/HighlightDecorator';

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
      type: 'code',
    }),
    defineArrayMember({
      type: 'block',
      marks: {
        decorators: [
          { title: 'B', value: 'strong', icon: MdFormatBold },
          { title: 'Emphasis', value: 'em', icon: MdFormatItalic },
          { title: 'Code', value: 'code', icon: MdCodeOff },
          {
            title: 'Underline',
            value: 'underline',
            icon: MdOutlineFormatUnderlined,
          },
          {
            title: 'Strike Through',
            value: 'strike-through',
            icon: MdStrikethroughS,
          },
          {
            title: 'Highlight',
            value: 'highlight',
            icon: PiHighlighterThin,
            component: HighlightDecorator,
          },
        ],

        annotations: [
          defineArrayMember({
            name: 'internalLink',
            type: 'object',
            title: 'Internal Link',
            icon: MdOutlineDatasetLinked,
            fields: [
              defineField({
                name: 'reference',
                type: 'reference',
                title: 'Reference',
                to: [{ type: 'blog' }, { type: 'project' }],
              }),
            ],
          }),

          defineArrayMember({
            name: 'externalLink',
            type: 'object',
            title: 'External Link',
            icon: FaExternalLinkSquareAlt,
            fields: [
              defineField({
                name: 'href',
                type: 'url',
                title: 'URL',
              }),
              defineField({
                name: 'blank',
                type: 'boolean',
                initialValue: true,
                title: 'Open in new tab',
              }),
            ],
          }),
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
        { title: 'Quote', value: 'blockquote' },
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
      name: 'ogImage',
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
