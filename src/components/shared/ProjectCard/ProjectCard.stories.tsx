import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen } from 'storybook/test';
import { mockProject } from '@/lib/mockData';
import { ProjectCard } from './ProjectCard';

const meta: Meta<typeof ProjectCard> = {
  title: 'Components/Shared/ProjectCard',
  component: ProjectCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Project Card to display a single project in Projects Page',
      },
    },
  },

  args: {
    className: 'md:min-w-200',
    project: mockProject,
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    project: {
      control: 'object',
      description: 'Project data shape coming from Sanity',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <ProjectCard {...args} />,
  play: async ({ canvas }) => {
    const name = canvas.getByTestId('project-name');
    const category = canvas.getByTestId('category');
    const tag = canvas.getByTestId('tag');
    const button = canvas.getByRole('button');

    await expect(name).toBeInTheDocument();
    await expect(category).toBeInTheDocument();
    await expect(tag).toBeInTheDocument();
    await expect(button).toBeInTheDocument();
  },
};

export const Expanded: Story = {
  render: (args) => <ProjectCard {...args} />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button');

    await expect(button).toBeInTheDocument();
    await userEvent.click(button);

    const imageUrl = screen.getByRole('img');
    const excerpt = screen.getByTestId('excerpt');
    const repoUrl = screen.getByTestId('repo');
    const liveUrl = screen.getByTestId('site-url');

    await expect(imageUrl).toBeInTheDocument();
    await expect(imageUrl).toHaveAttribute(
      'src',
      expect.stringContaining('cdn.sanity.io'),
    );
    await expect(excerpt).toBeInTheDocument();
    await expect(repoUrl).toBeInTheDocument();
    await expect(repoUrl).toHaveTextContent(/repository url/i);
    await expect(repoUrl).toHaveAttribute(
      'href',
      expect.stringContaining('github'),
    );
    await expect(liveUrl).toBeInTheDocument();
    await expect(liveUrl).toHaveTextContent(/live site/i);
    await expect(liveUrl).toHaveAttribute('href', 'https://harubloom.space');
  },
};
