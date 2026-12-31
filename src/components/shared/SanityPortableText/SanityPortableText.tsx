import Image from 'next/image';
import Link from 'next/link';
import type { PortableTextComponents } from 'next-sanity';
import { urlFor } from '@/sanity/lib/image';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { nightOwl } from 'react-syntax-highlighter/dist/esm/styles/hljs';

export const SanityPortableText: PortableTextComponents = {
  types: {
    imageWithAlt: (props) =>
      props.value ? (
        <div className="relative h-75 w-75">
          <Image
            src={urlFor(props.value).format('webp').url()}
            alt={props.value?.alt ?? ''}
            fill
            sizes="(max-width: 300px) 66vw"
            className="mx-auto object-cover"
            preload
          />
        </div>
      ) : null,

    code: ({ value }) =>
      value?.code ? (
        <SyntaxHighlighter language={value.language || 'text'} style={nightOwl}>
          {value.code}
        </SyntaxHighlighter>
      ) : null,
  },

  marks: {
    externalLink: ({ value, children }) => {
      const rel = value?.href?.startsWith('/')
        ? undefined
        : 'noreferrer noopener';

      return (
        <Link
          href={value.href}
          rel={rel}
          target={value?.blank ? '_blank' : '_self'}
          className="text-accent underline underline-offset-2"
        >
          {children}
        </Link>
      );
    },

    internalLink: ({ value, children }) => {
      const t = value?.target;
      if (!t?.slug) return <>{children}</>;
      const base = t._type === 'blog' ? '/blog' : '/projects';
      return (
        <Link
          href={`${base}/${t.slug}`}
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
    code: ({ children }) => (
      <code className="text-primary border-primary border px-2 py-px">
        {children}
      </code>
    ),
    underline: ({ children }) => (
      <span className="underline underline-offset-4">{children}</span>
    ),
    'strike-through': ({ children }) => (
      <span className="line-through">{children}</span>
    ),
    highlight: ({ children }) => (
      <span className="bg-primary text-background">{children}</span>
    ),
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
    h3: ({ children }) => <h3 className="text-primary">{children}</h3>,
    h4: ({ children }) => <h4 className="text-primary">{children}</h4>,
    h5: ({ children }) => <h5 className="text-primary">{children}</h5>,
    h6: ({ children }) => <h6 className="text-primary">{children}</h6>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
};
