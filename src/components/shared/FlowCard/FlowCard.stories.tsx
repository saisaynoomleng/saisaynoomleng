import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen } from 'storybook/test';
import { mockFlow } from '@/lib/mockData';
import { FlowCard } from './FlowCard';

const meta: Meta<typeof FlowCard> = {
  title: 'Components/Shared/FlowCard',
  component: FlowCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Development Flow Card to display a single flow in Protocols Page',
      },
    },
  },

  args: {
    flow: mockFlow,
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    flow: {
      control: 'object',
      description: 'Development flow data shape coming from Sanity',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <FlowCard {...args} />,
  play: async ({ canvas }) => {
    const prefix = canvas.getByText(/007/i);
    const title = canvas.getByText(/test real user journeys/i);
    const desc = canvas.getByText(/use Playwright for end-to-end testing./i);

    await expect(title).toBeInTheDocument();
    await expect(prefix).toBeInTheDocument();
    await expect(desc).toBeInTheDocument();
  },
};
