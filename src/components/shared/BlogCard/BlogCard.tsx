import { cn } from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { formatDateUS } from '@/lib/utils';
import { urlFor } from '@/sanity/lib/image';
import type { ALL_BLOGS_QUERY_DESC_RESULT } from '@/sanity/types';

type BlogCardProps = {
  className?: string;
  blog: Blog;
};

type Blog = NonNullable<ALL_BLOGS_QUERY_DESC_RESULT>[number];

export const BlogCard = ({
  className,
  blog,
}: BlogCardProps): React.JSX.Element | null => {
  const {
    name,
    publishedAt,
    imageUrl,
    imageAlt,
    excerpt,
    slug,
    tag,
    category,
  } = blog;

  if (!blog) return null;

  return (
    <div
      className={cn(
        'border-primary flex flex-col gap-y-4 border p-2 max-md:max-w-100 md:p-4',
        className,
      )}
    >
      {imageUrl ? (
        <div className="p-4 md:p-6">
          <Image
            src={urlFor(imageUrl).format('webp').url()}
            alt={imageAlt ?? ''}
            width={800}
            height={400}
            className="image-shadow mx-auto w-75 md:w-full"
            preload
          />
        </div>
      ) : null}

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-fs-500 font-header" data-testid="title">
            {name}
          </p>
          {publishedAt && (
            <p className="text-fs-300 text-primary">
              {formatDateUS(publishedAt)}
            </p>
          )}
        </div>

        <p className="line-clamp-2" data-testid="excerpt">
          {excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-x-1">
            <p className="border-primary text-fs-300 border px-2 py-1">
              {category}
            </p>
            <p
              className="border-primary text-fs-300 border px-2 py-1"
              data-testid="tag"
            >
              {tag}
            </p>
          </div>

          <Button
            asChild
            variant={'outline'}
            className="border-primary! hover:bg-primary/50! text-fs-300"
          >
            <Link href={`/logs/${slug}`}>
              <span>Read More</span>
              <span>
                <FaArrowRight />
              </span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
