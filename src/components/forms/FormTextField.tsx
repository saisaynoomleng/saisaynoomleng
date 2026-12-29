'use client';

import React, { ComponentPropsWithoutRef, useId } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Field, FieldLabel, FieldDescription, FieldError } from '../ui/field';
import { Input } from '../ui/input';

type FormTextFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label: string;
  description?: string;
  autoComplete?: React.HTMLInputAutoCompleteAttribute;
  type: React.HTMLInputTypeAttribute;
} & Omit<
  ComponentPropsWithoutRef<'input'>,
  | 'name'
  | 'id'
  | 'onBlur'
  | 'onChange'
  | 'autoComplete'
  | 'ref'
  | 'type'
  | 'aria-invalid'
  | 'value'
  | 'defaultValue'
>;

export const FormTextField = <T extends FieldValues>({
  name,
  control,
  type,
  label,
  description,
  autoComplete,
  ...props
}: FormTextFieldProps<T>): React.JSX.Element => {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}

          <Input
            {...props}
            {...field}
            type={type}
            autoComplete={autoComplete}
            id={id}
            aria-invalid={fieldState.invalid}
          />

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
