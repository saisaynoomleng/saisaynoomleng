import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from 'cn';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import { Separator } from '@/components/ui/separator';
import {
  type SignInFormInput,
  SignInFormSchema,
} from '@/lib/validations.schema';
import { FormTextField } from '../FormTextField';

type SignInFormProps = {
  className?: string;
  action: (data: SignInFormInput) => Promise<void>;
};

export const SignInForm = ({ className, action }: SignInFormProps) => {
  const form = useForm<SignInFormInput>({
    resolver: zodResolver(SignInFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<SignInFormInput> = async (data) => {
    await action(data);

    form.reset();
  };

  return (
    <Card className={cn('border-primary rounded-none border', className)}>
      <CardHeader>
        <CardTitle className="form-header text-fs-500 text-primary">
          Sign In
        </CardTitle>
        <CardDescription>Sign in to manage</CardDescription>
      </CardHeader>

      <Separator className="bg-primary/20" />

      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-y-4"
        >
          <FormTextField
            name="email"
            control={form.control}
            type="email"
            label="Email"
          />

          <FormTextField
            name="password"
            control={form.control}
            type="password"
            label="Password"
          />

          <Field orientation={'horizontal'}>
            <Button disabled={isSubmitting}>
              {isSubmitting ? <LoadingSpinner /> : 'Sign In'}
            </Button>
          </Field>
        </form>
      </CardContent>
    </Card>
  );
};
