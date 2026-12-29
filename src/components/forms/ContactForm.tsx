'use client';

import { ActionResponse } from '@/lib/types';
import { ContactFormInput, ContactFormSchema } from '@/lib/validations.schema';
import React from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Field, FieldError, FieldLabel } from '../ui/field';
import { Input } from '../ui/input';
import { cn } from 'cn';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '../ui/input-group';
import { Button } from '../ui/button';
import { LoadingSpinner } from '../shared/LoadingSpinner';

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
      <Controller
        name="name"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input
              {...field}
              type="text"
              id="name"
              placeholder="johndoe"
              autoComplete="name"
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="email"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              {...field}
              type="email"
              id="email"
              placeholder="johndoe@mail.com"
              autoComplete="email"
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="message"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="message">Message</FieldLabel>

            <InputGroup>
              <InputGroupTextarea
                {...field}
                id="message"
                minLength={10}
                maxLength={10_000}
                aria-invalid={fieldState.invalid}
              />

              <InputGroupAddon align={'block-end'}>
                <InputGroupText className="tabular-nums">
                  {field.value.length} / 10000
                </InputGroupText>
              </InputGroupAddon>
            </InputGroup>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Field orientation={'horizontal'}>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <LoadingSpinner /> : 'Submit'}
        </Button>
      </Field>
    </form>
  );
};
