import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PortableText } from 'next-sanity';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SanityPortableText } from '@/components/shared/SanityPortableText/SanityPortableText';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import type { PageParams } from '@/lib/types';
import { formatDateUS } from '@/lib/utils';
import { urlFor } from '@/sanity/lib/image';
import { sanityFetch } from '@/sanity/lib/live';
import { ALL_BLOGS_QUERY_ASC, BLOG_DETAIL_QUERY } from '@/sanity/lib/query';

const getData = async ({ params }: PageParams) => {
  const { data } = await sanityFetch({
    query: BLOG_DETAIL_QUERY,
    stega: false,
    perspective: 'published',
    params: await params,
  });

  return data;
};

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const data = await getData({ params });

  return {
    title: data?.seo?.metaTitle ?? 'Log detail',
    description: data?.seo?.metaDescription ?? undefined,

    robots: {
      index: !data?.seo?.noIndex,
      follow: !data?.seo?.noIndex,
    },

    openGraph: {
      title: data?.seo?.metaTitle ?? 'Log detail',
      description: data?.seo?.metaDescription ?? undefined,
      images: data?.seo?.ogImage
        ? [{ url: data.seo.ogImage, alt: data.seo.ogAlt ?? '' }]
        : [],
    },
  };
}

export async function generateStaticParams() {
  const { data: pages } = await sanityFetch({
    query: ALL_BLOGS_QUERY_ASC,
    stega: false,
    perspective: 'published',
  });

  return pages.map((p) => ({
    slug: p.slug,
  }));
}

const LogDetailPage = async ({ params }: PageParams) => {
  const data = await getData({ params });

  if (!data) return notFound();

  return (
    <Bounded as={'main'} size="md" isCentered>
      <SectionTitle as="h1" size="md">
        {data.name}
      </SectionTitle>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="overflow-hidden">
          {data.imageUrl && (
            <Image
              src={urlFor(data.imageUrl).format('webp').url()}
              alt={data.imageAlt ?? ''}
              width={600}
              height={400}
              className="w-full"
              preload
            />
          )}
        </div>

        <Table className="caption-top md:max-w-[50%]">
          <TableCaption className="text-primary">
            Log Specification
          </TableCaption>

          <TableBody>
            <TableRow>
              <TableCell className="text-primary">Reading Duration</TableCell>
              <TableCell className="text-right">{data.minRead} mins</TableCell>
            </TableRow>

            <TableRow>
              <TableCell className="text-primary">Published Date</TableCell>
              {data.publishedAt && (
                <TableCell className="text-right">
                  {formatDateUS(data.publishedAt)}
                </TableCell>
              )}
            </TableRow>

            <TableRow>
              <TableCell className="text-primary">Category</TableCell>
              <TableCell className="text-right">{data.category}</TableCell>
            </TableRow>

            <TableRow>
              <TableCell className="text-primary">Tag</TableCell>
              <TableCell className="text-right">{data.tag}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

      <p className="border-primary border-l-4 pl-4 md:pl-6">{data.excerpt}</p>

      {data.body && (
        <div className="prose prose-sm text-foreground">
          <PortableText value={data.body} components={SanityPortableText} />
        </div>
      )}
    </Bounded>
  );
};

export default LogDetailPage;
