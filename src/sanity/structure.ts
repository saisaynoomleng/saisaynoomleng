import { FaLinux } from 'react-icons/fa';
import { GiNewspaper } from 'react-icons/gi';
import { MdCategory, MdTag } from 'react-icons/md';
import { PiEngine, PiSuitcase } from 'react-icons/pi';
import type { StructureResolver } from 'sanity/structure';

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Sai Say Noom Leng')
    .items([
      S.divider().title('Operations'),
      S.listItem().singleton('siteSettings'),
      S.listItem().singleton('about-me'),
      S.documentTypeListItem('techStack').icon(FaLinux).title('Tech Stack'),
      S.documentTypeListItem('experience')
        .icon(PiSuitcase)
        .title('Job Experiences'),

      S.divider().title('Projects'),
      S.documentTypeListItem('projectCategory')
        .icon(MdCategory)
        .title('Project Categories'),
      S.documentTypeListItem('projectTag').icon(MdTag).title('Project Tags'),
      S.documentTypeListItem('project').icon(PiEngine).title('Projects'),

      S.divider().title('Logs'),
      S.documentTypeListItem('blogCategory')
        .icon(MdCategory)
        .title('Blog Categories'),
      S.documentTypeListItem('blogTag').icon(MdTag).title('Blog Tags'),
      S.documentTypeListItem('blog').icon(GiNewspaper).title('Blogs'),
    ]);
