'use client';

import { SignInForm } from '@/components/forms/SignInForm/SignInForm';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { authClient } from '@/lib/auth-client';
import { SignInFormInput } from '@/lib/validations.schema';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const SignInPage = () => {
  const router = useRouter();

  const handleSignIn = async (data: SignInFormInput) => {
    await authClient.signIn.email(
      {
        email: data.email,
        password: data.password,
      },
      {
        onSuccess: () => {
          router.push('/ko-sai');
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      },
    );
  };

  return (
    <Bounded
      as={'main'}
      size="md"
      isCentered
      className="flex min-h-dvh items-center justify-center"
    >
      <SignInForm action={handleSignIn} className="max-md:w-100" />
    </Bounded>
  );
};

export default SignInPage;
