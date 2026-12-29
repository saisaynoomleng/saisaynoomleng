import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { TechStackCard } from './TechStackCard';

const meta: Meta<typeof TechStackCard> = {
  title: 'Components/Shared/TechStackCard',
  component: TechStackCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'TechStack Card to display a single tech stack',
      },
    },
  },

  args: {
    stack: 'Next.js',
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    stack: {
      control: 'text',
      description: 'TechStack ',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <TechStackCard {...args} />,
  play: async ({ canvas }) => {
    const name = canvas.getByText(/next.js/i);

    await expect(name).toBeInTheDocument();
  },
};
