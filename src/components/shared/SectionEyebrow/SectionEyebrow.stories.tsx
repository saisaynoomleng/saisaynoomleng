import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { SectionEyebrow } from './SectionEyebrow';

const meta: Meta<typeof SectionEyebrow> = {
  title: 'Components/Shared/SectionEyebrow',
  component: SectionEyebrow,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Section eyebrow on top of the section title',
      },
    },
  },

  args: {},
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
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
    <SectionEyebrow {...args}>Technical Arsenal</SectionEyebrow>
  ),
  play: async ({ canvas }) => {
    const p = canvas.getByRole('paragraph');
    const icon = canvas.getByTestId('icon');

    await expect(p).toBeInTheDocument();
    await expect(icon).toBeInTheDocument();
  },
};
