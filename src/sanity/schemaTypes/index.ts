import { type SchemaTypeDefinition } from 'sanity';
import { blockContent, imageWithAlt } from './share.type';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // share types
    imageWithAlt,
    blockContent,
  ],
};
