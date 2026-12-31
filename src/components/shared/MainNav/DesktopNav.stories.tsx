import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { mockNavigation } from '@/lib/mockData';
import { DesktopNav } from './DesktopNav';

const meta: Meta<typeof DesktopNav> = {
  title: 'Components/Shared/DesktopNav',
  component: DesktopNav,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Main Desktop Navgation Menu',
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
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <DesktopNav {...args} />,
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
