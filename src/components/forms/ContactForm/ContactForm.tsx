'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from 'cn';
import type React from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import type { ActionResponse } from '@/lib/types';
import {
  type ContactFormInput,
  ContactFormSchema,
} from '@/lib/validations.schema';
import { LoadingSpinner } from '../../shared/LoadingSpinner';
import { Button } from '../../ui/button';
import { Field } from '../../ui/field';
import { FormTextareaField } from '../FormTextareaField';
import { FormTextField } from '../FormTextField';

type ContactFormProps = {
  className?: string;
  action: (data: ContactFormInput) => Promise<ActionResponse<ContactFormInput>>;
};

export const ContactForm = ({
  className,
  action,
}: ContactFormProps): React.JSX.Element => {
  const form = useForm<ContactFormInput>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<ContactFormInput> = async (data) => {
    const result = await action(data);

    if (!result.success) {
      form.setError(result.field as keyof ContactFormInput, {
        message: result.errorMessage,
      });

      return toast.error(result.errorMessage);
    }

    toast.success(result.message);
    return form.reset();
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className={cn('flex flex-col gap-y-4', className)}
    >
      <FormTextField
        name="name"
        control={form.control}
        type="text"
        label="Name"
        autoComplete="name"
      />

      <FormTextField
        name="email"
        control={form.control}
        type="email"
        label="Email"
        autoComplete="email"
      />

      <FormTextareaField
        name="message"
        control={form.control}
        label="Message"
      />

      <Field orientation={'horizontal'}>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <LoadingSpinner /> : 'Submit'}
        </Button>
      </Field>
    </form>
  );
};
