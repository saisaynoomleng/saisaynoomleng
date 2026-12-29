import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { ProjectMetric } from './ProjectMetric';

const meta: Meta<typeof ProjectMetric> = {
  title: 'Components/shared/ProjectMetric',
  tags: ['autodocs'],
  component: ProjectMetric,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Display the project metric with metric and text',
      },
    },
  },

  args: {
    className: 'min-w-100',
    metric: '448 of 500',
    text: 'commits are mine',
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    metric: {
      control: 'text',
      description: 'Metric title',
    },

    text: {
      control: 'text',
      description: 'Description of the metric',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const metric = canvas.getByText(/448 of 500/i);
    const text = canvas.getByText(/commits are mine/i);

    await expect(metric).toBeInTheDocument();
    await expect(text).toBeInTheDocument();
  },
};
