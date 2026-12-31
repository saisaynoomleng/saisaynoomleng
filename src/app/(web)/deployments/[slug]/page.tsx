import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortableText } from 'next-sanity';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { ProjectMetric } from '@/components/shared/ProjectMetric/ProjectMetric';
import { SanityPortableText } from '@/components/shared/SanityPortableText/SanityPortableText';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import type { PageParams } from '@/lib/types';
import { sanityFetch } from '@/sanity/lib/live';
import {
  ALL_PROJECTS_QUERY,
  PROJECT_DETAIL_PAGE_QUERY,
} from '@/sanity/lib/query';
import { Hero } from './_sections/Hero';

const getData = async ({ params }: PageParams) => {
  const { data } = await sanityFetch({
    query: PROJECT_DETAIL_PAGE_QUERY,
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
    title: data?.seo?.metaTitle ?? 'Project Detail',
    description: data?.seo?.metaDescription ?? undefined,

    robots: {
      index: !data?.seo?.noIndex,
      follow: !data?.seo?.noIndex,
    },

    openGraph: {
      title: data?.seo?.metaTitle ?? 'Project Detail',
      description: data?.seo?.metaDescription ?? undefined,
      images: data?.seo?.ogImage
        ? [
            {
              url: data.seo.ogImage,
              alt: data.seo.ogAlt ?? '',
            },
          ]
        : undefined,
    },
  };
}

export async function generateStaticParams() {
  const { data: pages } = await sanityFetch({
    query: ALL_PROJECTS_QUERY,
    stega: false,
    perspective: 'published',
  });

  return pages.map((d) => ({
    slug: d.slug,
  }));
}

const DeploymentDetailPage = async ({
  params,
}: PageParams): Promise<React.JSX.Element> => {
  const data = await getData({ params });

  if (!data) return notFound();

  return (
    <Bounded as={'main'} size="md" isCentered spacing="lg">
      <Hero
        name={data.name as string}
        stack={data.stacks as string[]}
        models={data.models ?? undefined}
        integrations={data.integratioins ?? undefined}
        excerpt={data.excerpt as string}
        role={data.role as string}
        isPrivate={data.isPrivate as boolean}
        isAI={data.isAI as boolean}
        siteUrl={data.siteUrl as string}
        repoUrl={data.repoUrl as string}
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        <ProjectMetric
          metric={`${data.commits.total} of ${data.commits.mine}`}
          text="commits are mine"
        />

        <ProjectMetric metric={`${data.testCases}+`} text="test cases" />

        <ProjectMetric
          metric={`${data.coverage}%`}
          text="coverage floor enforced in CI"
        />

        <ProjectMetric
          metric={`${data.performance}%`}
          text="Lighthouse score"
        />
      </div>

      {data.problem && (
        <div className="prose prose-sm text-foreground min-w-full">
          <SectionTitle as="h2" className="text-foreground">
            Problem Analysis
          </SectionTitle>
          <PortableText value={data.problem} components={SanityPortableText} />
        </div>
      )}

      {data.solution && (
        <div className="prose prose-sm text-foreground min-w-full">
          <SectionTitle as="h2" className="text-foreground">
            Solution Design
          </SectionTitle>
          <PortableText value={data.solution} components={SanityPortableText} />
        </div>
      )}

      {data.architecture && (
        <div className="prose prose-sm text-foreground min-w-full">
          <SectionTitle as="h2" className="text-foreground">
            System Architecture
          </SectionTitle>
          <PortableText
            value={data.architecture}
            components={SanityPortableText}
          />
        </div>
      )}

      {data.tradeOff && (
        <div className="prose prose-sm text-foreground min-w-full">
          <SectionTitle as="h2" className="text-foreground">
            Engineering Tradeoff
          </SectionTitle>
          <PortableText value={data.tradeOff} components={SanityPortableText} />
        </div>
      )}

      {data.nextVersion && (
        <div className="prose prose-sm text-foreground min-w-full">
          <SectionTitle as="h2" className="text-foreground">
            Next Iteration
          </SectionTitle>
          <PortableText
            value={data.nextVersion}
            components={SanityPortableText}
          />
        </div>
      )}

      {data.walkthrough && (
        <div className="prose prose-sm text-foreground min-w-full">
          <SectionTitle as="h2" className="text-foreground">
            System Walkthrough
          </SectionTitle>
          <PortableText
            value={data.walkthrough}
            components={SanityPortableText}
          />
        </div>
      )}
    </Bounded>
  );
};

export default DeploymentDetailPage;
