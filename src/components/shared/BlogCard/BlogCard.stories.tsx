import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mockBlog, mockProject } from '@/lib/mockData';
import { expect, screen } from 'storybook/test';
import { BlogCard } from './BlogCard';

const meta: Meta<typeof BlogCard> = {
  title: 'Components/Shared/BlogCard',
  component: BlogCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Blog Card to display a blog in Blogs Page',
      },
    },
  },

  args: {
    className: 'md:w-200',
    blog: mockBlog,
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    blog: {
      control: 'object',
      description: 'Blog data shape coming from Sanity',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <BlogCard {...args} />,
  play: async ({ canvas }) => {
    const img = canvas.getByRole('img');
    const title = canvas.getByTestId('title');
    const date = canvas.getByText(/dec 28, 2026/i);
    const excerpt = canvas.getByTestId('excerpt');
    const cat = canvas.getByText(/computer science/i);
    const tag = canvas.getByTestId(/tag/i);
    const link = canvas.getByRole('link');

    await expect(img).toBeInTheDocument();
    await expect(img).toHaveAttribute(
      'src',
      expect.stringContaining('cdn.sanity.io'),
    );
    await expect(img).toHaveAttribute('alt', 'big o image');
    await expect(title).toBeInTheDocument();
    await expect(date).toBeInTheDocument();
    await expect(excerpt).toBeInTheDocument();
    await expect(cat).toBeInTheDocument();
    await expect(tag).toBeInTheDocument();
    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute(
      'href',
      expect.stringContaining('/logs/'),
    );
  },
};
