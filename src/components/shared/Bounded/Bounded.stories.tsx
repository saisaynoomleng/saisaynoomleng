import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Bounded } from './Bounded';
import { expect } from 'storybook/test';

const meta: Meta<typeof Bounded> = {
  title: 'Components/shared/Bounded',
  tags: ['autodocs'],
  component: Bounded,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Component wrapper with default classes',
      },
    },
  },

  args: {},
  argTypes: {
    as: {
      control: false,
      description: 'Element type of the wrapper, default to SECTION',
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
          summary: 'Maximum size of the wrapper',
          detail: `
            sm: 'max-w-4xl',
            md: 'max-w-7xl',
            full: 'max-w-none',
          `.trim(),
        },
      },
    },

    padding: {
      control: 'radio',
      options: ['none', 'sm', 'md', 'lg'],
      table: {
        type: {
          summary: 'Default horizontal padding of the wrapper',
          detail: `
            none: '',
            sm: 'px-4 md:px-6 lg:px-8',
            md: 'px-6 md:px-8 lg:px-10',
            lg: 'px-8 md:px-10 lg:px-12',
          `.trim(),
        },
      },
    },

    spacing: {
      control: 'radio',
      options: ['none', 'sm', 'md', 'lg'],
      table: {
        type: {
          summary:
            'Default space between the children components inside the wrapper',
          detail: `
            none: '',
            sm: 'space-y-6 md:space-y-8 lg:space-y-10',
            md: 'space-y-8 md:space-y-10 lg:space-y-12',
            lg: 'space-y-10 md:space-y-12 lg:space-y-14',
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
    <Bounded {...args}>
      <h1>Heading 1</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis, neque.
      </p>
    </Bounded>
  ),
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading');
    const p = canvas.getByRole('paragraph');
    const wrapper = p.parentElement;

    await expect(heading).toBeInTheDocument();
    await expect(p).toBeInTheDocument();
    await expect(wrapper?.tagName).toBe('SECTION');
  },
};

export const Main: Story = {
  args: {
    as: 'main',
    size: 'sm',
    isCentered: true,
    spacing: 'none',
    className: 'border',
  },
  render: (args) => (
    <Bounded {...args}>
      <h1>Heading 1</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis, neque.
      </p>
    </Bounded>
  ),
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading');
    const p = canvas.getByRole('paragraph');
    const wrapper = p.parentElement;

    await expect(heading).toBeInTheDocument();
    await expect(p).toBeInTheDocument();
    await expect(wrapper?.tagName).toBe('MAIN');
  },
};
