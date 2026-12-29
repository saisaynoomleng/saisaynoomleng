import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { SectionTitle } from './SectionTitle';

const meta: Meta<typeof SectionTitle> = {
  title: 'Components/Shared/SectionTitle',
  component: SectionTitle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Section title',
      },
    },
  },

  args: {},
  argTypes: {
    as: {
      control: false,
      description: 'Heading Element type of the wrapper, default to H1',
    },

    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    size: {
      control: 'radio',
      options: ['sm', 'md', 'full'],
      table: {
        type: {
          summary: 'Default font size of the wrapper',
          detail: `
            sm: 'text-fs-500 md:text-fs-600',
            md: 'text-fs-600 md:text-fs-700',
            lg: 'text-fs-700 md:text-fs-800',
          `.trim(),
        },
      },
    },

    children: {
      control: false,
      description: 'React node',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <SectionTitle {...args} size="md">
      The tools behind the systems i build
    </SectionTitle>
  ),
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading');

    await expect(heading).toBeInTheDocument();
    await expect(heading?.tagName).toBe('H1');
  },
};

export const H2: Story = {
  render: (args) => (
    <SectionTitle {...args} as="h2">
      The tools behind the systems i build
    </SectionTitle>
  ),
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading');

    await expect(heading).toBeInTheDocument();
    await expect(heading?.tagName).toBe('H2');
  },
};
