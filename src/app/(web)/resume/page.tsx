import { cn } from 'cn';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortableText } from 'next-sanity';
import type React from 'react';
import { GoSquareFill } from 'react-icons/go';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SanityPortableText } from '@/components/shared/SanityPortableText/SanityPortableText';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { formatDateUSMonth } from '@/lib/utils';
import { sanityFetch } from '@/sanity/lib/live';
import { CREDENTIAL_PAGE_QUERY } from '@/sanity/lib/query';
import { CredentialActionButtons } from './_sections/CredentialActionButtons';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'The technologies, tools, and skills I work with as a full-stack developer.',
  openGraph: {
    title: 'Resume | Sai Say Noom Leng',
    description:
      'The technologies, tools, and skills I work with as a full-stack developer.',
    url: 'https://snoomleng.com/resume',
    type: 'profile',
  },
  alternates: {
    canonical: 'https://snoomleng.com/resume',
  },
};

const PRINT_TITLE =
  'print:font-roboto print:text-fs-500 print:font-semibold print:text-background';

const PRINT_PROSE =
  'prose prose-md text-foreground print:text-background min-w-full';

const CredentialPage = async (): Promise<React.JSX.Element> => {
  const { data: resume } = await sanityFetch({
    query: CREDENTIAL_PAGE_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!resume) return notFound();

  const { name, aboutMe, socialLinks, technicalSkills, experience, projects } =
    resume;

  return (
    <Bounded
      as={'main'}
      size="md"
      isCentered
      className="print:bg-foreground print:text-background print:font-roboto print:print-content flex flex-col gap-y-4"
    >
      <CredentialActionButtons />

      <div>
        <SectionTitle
          as="h1"
          size="md"
          className="print:font-roboto print:font-semibold"
        >
          {name}
        </SectionTitle>

        <div className="flex gap-x-2">
          {aboutMe?.roles?.map((r) => {
            const isLast =
              aboutMe?.roles &&
              r.name === aboutMe?.roles[aboutMe.roles?.length - 1].name;

            return (
              <p
                className="text-fs-500 print:text-fs-400 flex items-center gap-x-2 print:font-semibold"
                key={r._key}
              >
                <span>{r.name}</span>
                <span className={cn(isLast ? 'hidden' : 'inline-block')}>
                  <GoSquareFill size={14} aria-hidden />
                </span>
              </p>
            );
          })}
        </div>

        <div className="print:text-fs-300 flex flex-wrap gap-x-2 divide-x-2">
          <p className="pr-2">
            {aboutMe?.metadata?.city}, {aboutMe?.metadata?.state}
          </p>

          <Link
            rel="nofollow noreferrer"
            href={`http://www.${socialLinks.linkedIn}`}
            target="_blank"
            className="text-secondary px-2"
          >
            {socialLinks.linkedIn}
          </Link>

          <Link
            rel="nofollow noreferrer"
            href={`https://www.${socialLinks.gitHub}`}
            target="_blank"
            className="text-secondary px-2"
          >
            {socialLinks.gitHub}
          </Link>
        </div>

        <hr className="border-primary print:border-background mt-2 border-t-3" />
      </div>

      <div className="space-y-2">
        <SectionTitle as="h2" size="sm" className={PRINT_TITLE}>
          Summary
        </SectionTitle>
        <hr />

        {aboutMe?.summary && (
          <div className={PRINT_PROSE}>
            <PortableText
              value={aboutMe.summary}
              components={SanityPortableText}
            />
          </div>
        )}
      </div>

      <div className="space-y-2">
        <SectionTitle as="h2" size="sm" className={PRINT_TITLE}>
          Personal Projects
        </SectionTitle>
        <hr />

        <div className="flex flex-col gap-y-8">
          {projects.map((p) => (
            <div key={p.slug} className="flex flex-col gap-y-4">
              <div className="sapce-y-2">
                <p className="font-semibold">
                  <span>{p.name}</span>
                  <span> [{p.tag}]</span>
                </p>

                <div className="flex flex-wrap items-center gap-x-2">
                  <Link
                    rel="nofollow noreferrer"
                    href={p.siteUrl as string}
                    target="_blank"
                    className="text-secondary"
                  >
                    {p.siteUrl}
                  </Link>

                  <p> | </p>

                  <Link
                    rel="nofollow noreferrer"
                    href={p.repoUrl as string}
                    target="_blank"
                    className="text-secondary"
                  >
                    {p.repoUrl}
                  </Link>
                </div>
              </div>

              <p>{p.excerpt}</p>

              {p.solution && (
                <div className={PRINT_PROSE}>
                  <PortableText
                    value={p.solution}
                    components={SanityPortableText}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <SectionTitle as="h2" size="sm" className={PRINT_TITLE}>
          Technical Skills
        </SectionTitle>
        <hr />

        <div className="flex flex-col gap-y-2">
          {technicalSkills.map((t) => (
            <div key={t._id} className="flex gap-x-2">
              <p className="text-primary font-semibold">{t.name}:</p>
              <p>{t.stacks?.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <SectionTitle as="h2" size="sm" className={PRINT_TITLE}>
          Professional Experiences
        </SectionTitle>
        <hr />

        <div className="flex flex-col gap-y-8">
          {experience
            .filter((e) => e.techRelated)
            .map((e) => (
              <div className="flex flex-col gap-y-2" key={e.name}>
                <p className="font-semibold">
                  {e.organization
                    ? e.organization
                    : 'Independent Software Developer'}
                </p>
                <div>
                  <div className="flex items-center justify-between gap-x-2">
                    <p>{e.role}</p>
                    {e.startedAt && (
                      <p>
                        {formatDateUSMonth(e.startedAt)}—
                        {e.endedAt === null
                          ? 'Present'
                          : formatDateUSMonth(e.endedAt)}
                      </p>
                    )}
                  </div>
                </div>

                <ul className="list-inside list-disc space-y-2">
                  {e.body?.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </div>

      <div className="space-y-2">
        <SectionTitle as="h2" size="sm" className={PRINT_TITLE}>
          Earlier Experiences
        </SectionTitle>
        <hr />

        <div className="flex flex-col gap-y-8">
          {experience
            .filter((e) => !e.techRelated)
            .map((e) => (
              <div className="flex flex-col gap-y-2" key={e.name}>
                <p className="font-semibold">
                  {e.organization
                    ? e.organization
                    : 'Independent Software Developer'}
                </p>
                <div>
                  <div className="flex items-center justify-between gap-x-2">
                    <p>{e.role} </p>
                    {e.startedAt && (
                      <p>
                        {formatDateUSMonth(e.startedAt)}—
                        {e.endedAt === null
                          ? 'Present'
                          : formatDateUSMonth(e.endedAt)}
                      </p>
                    )}
                  </div>
                </div>

                <ul className="list-inside list-disc space-y-2">
                  {e.body?.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </div>

      <div className="space-y-2">
        <SectionTitle as="h2" size="sm" className={PRINT_TITLE}>
          Education
        </SectionTitle>
        <hr />

        <div className="flex flex-col gap-y-8">
          {aboutMe?.educations?.map((e) => (
            <div key={e._key} className="flex flex-col gap-y-2">
              <div className="flex items-center justify-between">
                <p>
                  <span className="font-semibold">{e.name}</span>
                  <span> | {e.location}</span>
                </p>

                <p>
                  {e.endedAt
                    ? `Awarded: ${formatDateUSMonth(e.endedAt)}`
                    : 'On a temporary break'}
                </p>
              </div>

              <p className="italic">{e.degree}</p>
            </div>
          ))}
        </div>
      </div>
    </Bounded>
  );
};

export default CredentialPage;
