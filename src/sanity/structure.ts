import type { StructureResolver } from 'sanity/structure';

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Sai Say Noom Leng')
    .items([
      S.divider().title('Operations'),
      S.listItem().singleton('siteSettings'),
      S.listItem().singleton('about-me'),
    ]);
