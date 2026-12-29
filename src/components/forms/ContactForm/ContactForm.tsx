'use client';

import { ActionResponse } from '@/lib/types';
import { ContactFormInput, ContactFormSchema } from '@/lib/validations.schema';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Field } from '../../ui/field';
import { cn } from 'cn';
import { Button } from '../../ui/button';
import { LoadingSpinner } from '../../shared/LoadingSpinner';
import { FormTextField } from '../FormTextField';
import { FormTextareaField } from '../FormTextareaField';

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
