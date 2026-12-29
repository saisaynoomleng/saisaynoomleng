import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { Logo } from './Logo';

const meta: Meta<typeof Logo> = {
  title: 'Components/Shared/Logo',
  component: Logo,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Sai Say Noom Leng logo',
      },
    },
  },

  args: {
    isFull: true,
  },
  argTypes: {
    isFull: {
      control: 'boolean',
      description: "Whether to render as full or short text 'S'",
    },
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const img = canvas.getByRole('img');

    await expect(img).toBeInTheDocument();
    await expect(img).toHaveAttribute('src', '/logo.svg?w=640&q=75');
  },
};

export const Short: Story = {
  args: { isFull: false },
  play: async ({ canvas }) => {
    const img = canvas.getByRole('img');

    await expect(img).toBeInTheDocument();
    await expect(img).toHaveAttribute('src', '/logo-s.svg?w=640&q=75');
  },
};
