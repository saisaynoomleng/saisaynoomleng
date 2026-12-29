import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { ContactForm } from './ContactForm';
import { mockFormAction } from '@/lib/mockData';

const meta: Meta<typeof ContactForm> = {
  title: 'Forms/ContactForm',
  component: ContactForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Contact form for the user to contact the admin',
      },
    },
  },

  args: {
    action: mockFormAction,
    className: 'md:w-200',
  },
  argTypes: {},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <ContactForm {...args} />,
  play: async ({ canvas }) => {
    const name = canvas.getByLabelText(/name/i);
    const email = canvas.getByLabelText(/email/i);
    const message = canvas.getByLabelText(/message/i);
    const submit = canvas.getByRole('button');

    await expect(name).toBeInTheDocument();
    await expect(email).toBeInTheDocument();
    await expect(message).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();
  },
};

export const Invalid: Story = {
  render: (args) => <ContactForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const name = canvas.getByLabelText(/name/i);
    const email = canvas.getByLabelText(/email/i);
    const message = canvas.getByLabelText(/message/i);
    const submit = canvas.getByRole('button');

    await userEvent.click(submit);
    await expect(name).toBeInvalid();
    await expect(email).toBeInvalid();
    await expect(message).toBeInvalid();
  },
};

export const FillForm: Story = {
  render: (args) => <ContactForm {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    const name = canvas.getByLabelText(/name/i);
    const email = canvas.getByLabelText(/email/i);
    const message = canvas.getByLabelText(/message/i);
    const submit = canvas.getByRole('button');

    await userEvent.type(name, 'johndoe');
    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.type(message, 'Hello, sai say noom leng.');
    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      name: 'johndoe',
      email: 'johndoe@mail.com',
      message: 'Hello, sai say noom leng.',
    });
  },
};
