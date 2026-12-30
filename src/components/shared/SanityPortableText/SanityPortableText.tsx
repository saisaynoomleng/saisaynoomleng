import Image from 'next/image';
import Link from 'next/link';
import type { PortableTextComponents } from 'next-sanity';
import { TbFlowerFilled } from 'react-icons/tb';
import { urlFor } from '@/sanity/lib/image';
import { SectionTitle } from '../SectionTitle/SectionTitle';

export const SanityPortableText: PortableTextComponents = {
  types: {
    imageWithAlt: (props) =>
      props.value ? (
        <div className="relative h-75 w-75">
          <Image
            src={urlFor(props.value).format('webp').url()}
            alt={props.value?.alt ?? ''}
            fill
            loading="lazy"
            sizes="(max-width: 300px) 66vw"
            className="mx-auto object-cover"
            preload
          />
        </div>
      ) : null,
  },

  marks: {
    link: ({ value, children }) => {
      const rel = !value.href.startsWith('/')
        ? 'noreferrer noopener'
        : undefined;

      return (
        <Link
          href={value.href}
          rel={rel}
          className="text-accent underline underline-offset-2"
        >
          {children}
        </Link>
      );
    },

    strong: ({ children }) => (
      <span className="text-primary font-semibold">{children}</span>
    ),
    em: ({ children }) => <span className="italic">{children}</span>,
  },

  list: {
    number: ({ children }) => <ol className="list-decimal">{children}</ol>,
    bullet: ({ children }) => <ul className="list-disc">{children}</ul>,
  },

  listItem: {
    number: ({ children }) => (
      <li className="marker:text-primary">{children}</li>
    ),
    bullet: ({ children }) => (
      <li className="marker:text-primary">{children}</li>
    ),
  },

  block: {
    normal: ({ children }) => <p>{children}</p>,
    h1: ({ children }) => <h1 className="text-primary">{children}</h1>,
    h2: ({ children }) => <h2 className="text-primary">{children}</h2>,
    h3: ({ children }) => <h1 className="text-primary">{children}</h1>,
    h4: ({ children }) => <h4 className="text-primary">{children}</h4>,
    h5: ({ children }) => <h5 className="text-primary">{children}</h5>,
    h6: ({ children }) => <h6 className="text-primary">{children}</h6>,
  },
};
