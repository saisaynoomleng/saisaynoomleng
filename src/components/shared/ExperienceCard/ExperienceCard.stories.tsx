import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { mockExperience } from '@/lib/mockData';
import { ExperienceCard } from './ExperienceCard';

const meta: Meta<typeof ExperienceCard> = {
  title: 'Components/Shared/ExperienceCard',
  component: ExperienceCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Experience Card to display a single experience',
      },
    },
  },

  args: {
    className: 'md:min-w-200',
    experience: mockExperience,
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    experience: {
      control: 'object',
      description: 'Experience data shape coming from Sanity',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <ExperienceCard {...args} />,
  play: async ({ canvas }) => {
    const name = canvas.getByText(/visual media/i);
    const year = canvas.getByText(/2016/i);
    const role = canvas.getByText(/editorial photographer/i);
    const org = canvas.getByText(/greenmile production/i);
    const lists = canvas.getAllByRole('listitem');

    await expect(name).toBeInTheDocument();
    await expect(year).toBeInTheDocument();
    await expect(role).toBeInTheDocument();
    await expect(org).toBeInTheDocument();
    await expect(lists).toHaveLength(2);
  },
};
