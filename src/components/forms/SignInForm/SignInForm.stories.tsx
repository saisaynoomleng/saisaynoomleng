import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { SignInForm } from './SignInForm';

const meta: Meta<typeof SignInForm> = {
  title: 'Forms/SignInForm',
  component: SignInForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'SignIn form for the admin to sign in to dashboard',
      },
    },
  },

  args: {
    action: fn(),
    className: 'md:w-200',
  },
  argTypes: {},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <SignInForm {...args} />,
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText(/email/i);
    const password = canvas.getByLabelText(/password/i);
    const submit = canvas.getByRole('button');

    await expect(email).toBeInTheDocument();
    await expect(password).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();
  },
};

export const Invalid: Story = {
  render: (args) => <SignInForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByLabelText(/email/i);
    const password = canvas.getByLabelText(/password/i);
    const submit = canvas.getByRole('button');

    await userEvent.click(submit);
    await expect(email).toBeInvalid();
    await expect(password).toBeInvalid();
  },
};

export const FillForm: Story = {
  render: (args) => <SignInForm {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    const email = canvas.getByLabelText(/email/i);
    const password = canvas.getByLabelText(/password/i);
    const submit = canvas.getByRole('button');

    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.type(password, 'secret123');
    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      email: 'johndoe@mail.com',
      password: 'secret123',
    });
  },
};
