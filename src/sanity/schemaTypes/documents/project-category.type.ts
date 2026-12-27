import { MdCategory } from 'react-icons/md';
import { defineField, defineType } from 'sanity';

export const projectCategoryType = defineType({
  name: 'projectCategory',
  icon: MdCategory,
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
        source: (doc) => `${doc.name}-project-category`,
      },
    }),
  ],
});
