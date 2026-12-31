import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { env } from '@/lib/env/server';
import { sanityFetch } from '@/sanity/lib/live';
import { RECRUITER_PAGE_QUERY } from '@/sanity/lib/query';
import { Hero } from './_sections/Hero';
import { Referral } from './_sections/Referral';
import { Specification } from './_sections/Specification';

export const metadata: Metadata = {
  title: 'Recruiters',
  description:
    'Meet Sai Say Noom Leng, a full-stack developer working with TypeScript, React, Next.js, and Node.js. Explore his experience, projects, and professional background.',
  openGraph: {
    title: 'A Quick Introduction | Sai Say Noom Leng',
    description:
      'A short introduction to Sai Say Noom Leng, his development experience, technical skills, and projects.',
    url: 'https://snoomleng.com/recruiters',
    type: 'profile',
  },
  alternates: {
    canonical: 'https://snoomleng.com/recruiters',
  },
};

const RecruitersPage = async (): Promise<React.JSX.Element> => {
  const { data } = await sanityFetch({
    query: RECRUITER_PAGE_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!data) return notFound();

  return (
    <Bounded as={'main'} size="md" isCentered>
      <Hero />
      <Specification spec={data.spec} />

      <Bounded padding="none" className="space-y-2">
        <SectionTitle as="h2" size="sm">
          Proof in {data.totalFeaturedProjects} links
        </SectionTitle>
        <ul className="list-inside list-disc">
          {data.featuredProjects.map((p) => (
            <li key={p._id}>
              <Link
                href={`/deployments/${p.slug}`}
                className="text-primary underline underline-offset-4"
              >
                A published AI Learning App
              </Link>
              <span>
                , with {p.myCommit} of {p.totalCommit} commits are his.
              </span>
            </li>
          ))}
        </ul>
      </Bounded>

      <Bounded padding="none" spacing="sm">
        <SectionTitle as="h2">Contact</SectionTitle>

        <div>
          <p>
            The fastest route is a{' '}
            <Link
              href={env.LINKEDIN_URL}
              target="_blank"
              rel="noreferrer nofollow"
              className="text-primary underline underline-offset-4"
            >
              LinkedIn Message.
            </Link>
          </p>

          <p>
            Code is on{' '}
            <Link
              href={env.GITHUB_URL}
              target="_blank"
              rel="noreferrer nofollow"
              className="text-primary underline underline-offset-4"
            >
              GitHub.
            </Link>
          </p>
        </div>
      </Bounded>

      <Referral />
    </Bounded>
  );
};

export default RecruitersPage;
