import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ContactForm } from './ContactForm';
import { expect, fn } from 'storybook/test';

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
    action: fn(async () => ({
      success: true as const,
      message: 'Submitted',
    })),
    className: 'md:w-200',
  },
  argTypes: {},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <ContactForm {...args} />,
  play: async ({ canvas, userEvent }) => {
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
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    await expect(message).toHaveAttribute('aria-invalid', 'true');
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
