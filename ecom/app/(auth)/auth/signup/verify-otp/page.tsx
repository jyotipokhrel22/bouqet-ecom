'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { redirect, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Key } from 'lucide-react';
import { z } from 'zod';
import { resendOtp, verifyOtp } from '@/app/action/auth.action';
import { toast } from 'sonner';

const VERIFY_CODE_SCHEMA = z.object({
  code: z.string().length(6, { message: 'Verification code must be 6 digits' }),
});

type VerifyCodeFormValues = z.infer<typeof VERIFY_CODE_SCHEMA>;

const VerifyCode = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerifyCodeFormValues>({
    resolver: zodResolver(VERIFY_CODE_SCHEMA),
  });

  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const token = searchParams.get('token');

  const onSubmit = async (data: VerifyCodeFormValues) => {
    if (!token) redirect('/auth/signup');
    const res = await verifyOtp({ token: token, otp: data.code });
    if (!res.success) {
      return toast.error(res.message);
    }

    if (res.data.data.user.role === 'SELLER') {
      return redirect('/seller');
    }
    redirect('/');
  };

  const handleResend = async () => {
    if (!token) redirect('/auth/signup');
    const res = await resendOtp({ token: token });
    if (!res.success) {
      return toast.error(res.message);
    }

    return toast('Resend success');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background animate-fadeIn">
      <Card className="w-full max-w-md bg-card text-card-foreground shadow-lg rounded-xl p-6">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-serif mb-2">
            Verify Email
          </CardTitle>
          <p className="text-muted-foreground">
            Enter the verification code sent to{' '}
            <span className="font-medium">{email}</span>
          </p>
        </CardHeader>
        <CardContent className="mt-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Verification Code */}
            <div className="space-y-2">
              <Label htmlFor="code">Verification Code</Label>
              <div className="relative">
                <Input
                  id="code"
                  type="text"
                  placeholder="Enter 6-digit code"
                  {...register('code')}
                  className="pl-10"
                />
                <Key
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
              </div>
              {errors.code && (
                <p className="text-destructive text-sm mt-1">
                  {errors.code.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={isSubmitting}
            >
              Verify
            </Button>
          </form>

          <div className="text-center mt-4 text-sm text-muted-foreground">
            Didn't receive a code?{' '}
            <button
              onClick={handleResend}
              className="text-accent hover:underline"
            >
              Resend Code
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VerifyCode;
