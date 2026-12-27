import { MdTag } from 'react-icons/md';
import { defineField, defineType } from 'sanity';

export const blogTagType = defineType({
  name: 'blogTag',
  icon: MdTag,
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
        source: (doc) => `${doc.name}-blog-tag`,
      },
    }),
  ],
});
