import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mockNavigation } from '@/lib/mockData';
import { expect } from 'storybook/test';
import { MobileNav } from './MobileNav';

const meta: Meta<typeof MobileNav> = {
  title: 'Components/Shared/MobileNav',
  component: MobileNav,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Main Mobile Navgation Menu',
      },
    },
  },

  args: {
    menu: mockNavigation,
  },
  argTypes: {
    menu: {
      control: false,
      description: 'Main Navigation menu data shape coming from Sanity',
    },

    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },
  },

  decorators: [
    (Story) => (
      <div className="relative">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <MobileNav {...args} />,
  play: async ({ canvas }) => {
    const identity = canvas.getByRole('link', { name: /identity/i });
    const deployments = canvas.getByRole('link', { name: /deployments/i });
    const protocols = canvas.getByRole('link', { name: /protocols/i });
    const credential = canvas.getByRole('link', { name: /credential/i });
    const logs = canvas.getByRole('link', { name: /logs/i });
    const uplink = canvas.getByRole('link', { name: /uplink/i });

    await expect(identity).toBeInTheDocument();
    await expect(identity).toHaveAttribute('href', '/identity');

    await expect(deployments).toBeInTheDocument();
    await expect(deployments).toHaveAttribute('href', '/deployments');

    await expect(protocols).toBeInTheDocument();
    await expect(protocols).toHaveAttribute('href', '/protocols');

    await expect(credential).toBeInTheDocument();
    await expect(credential).toHaveAttribute('href', '/credential');

    await expect(logs).toBeInTheDocument();
    await expect(logs).toHaveAttribute('href', '/logs');

    await expect(uplink).toBeInTheDocument();
    await expect(uplink).toHaveAttribute('href', '/uplink');
  },
};
