'use client';

import { type ComponentPropsWithoutRef, useId } from 'react';
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { Field, FieldDescription, FieldError, FieldLabel } from '../ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '../ui/input-group';

type FormTextareaFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label: string;
  minLength?: number;
  maxLength?: number;
  description?: string;
} & Omit<
  ComponentPropsWithoutRef<'textarea'>,
  | 'name'
  | 'id'
  | 'minLength'
  | 'maxLength'
  | 'onBlur'
  | 'onChange'
  | 'value'
  | 'defaultValue'
  | 'ref'
  | 'aria-invalid'
>;

export const FormTextareaField = <T extends FieldValues>({
  name,
  control,
  label,
  minLength = 10,
  maxLength = 10_000,
  description,
  ...props
}: FormTextareaFieldProps<T>) => {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}

          <InputGroup>
            <InputGroupTextarea
              {...props}
              {...field}
              id={id}
              minLength={minLength}
              maxLength={maxLength}
              aria-invalid={fieldState.invalid}
              className="h-20 max-h-20"
            />

            <InputGroupAddon align={'block-end'}>
              <InputGroupText className="tabular-nums">
                {String(field.value.length)} / 10000
              </InputGroupText>
            </InputGroupAddon>
          </InputGroup>

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
