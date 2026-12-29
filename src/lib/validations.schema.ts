import * as z from 'zod';

export const ContactFormSchema = z.object({
  name: z.string().min(1, { error: 'Name is required' }),
  email: z.email().min(1, { error: 'Email is required' }),
  message: z
    .string()
    .min(10, { error: 'Message must have at least 10 characters' })
    .max(10_000, { error: 'Message cannot exceeds 10,000 characters' }),
});
export type ContactFormInput = z.input<typeof ContactFormSchema>;

export const SignInFormSchema = z.object({
  email: z.email().min(1, { error: 'Email is required' }),
  password: z.string().min(1, { error: 'Password is required' }),
});
export type SignInFormInput = z.input<typeof SignInFormSchema>;
