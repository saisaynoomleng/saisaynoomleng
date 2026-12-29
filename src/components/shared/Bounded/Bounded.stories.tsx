import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Bounded } from './Bounded';

const meta: Meta<typeof Bounded> = {
  title: 'Components/shared/Bounded',
  tags: ['autodocs'],
  component: Bounded,
  parameters: {
    layout: 'fullscreen',
    docs: {
      component: {
        description: 'Component wrapper with default classes',
      },
    },
  },

  args: {},
  argTypes: {},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
