'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Mail, Lock } from 'lucide-react';

import { SIGNUP_SCHEMA, SignupFormValues } from '@/lib/schema';
import { signupUser } from '@/app/action/auth.action';
import { toast } from 'sonner';
import { redirect } from 'next/navigation';

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<SignupFormValues>({
    resolver: zodResolver(SIGNUP_SCHEMA),
    defaultValues: {
      role: 'CUSTOMER',
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    const res = await signupUser(data);
    if (!res.success) {
      return toast.error(res.message);
    }
    const { token } = res.data.data;
    redirect(`/auth/signup/verify-otp?token=${token}&email=${data.email}`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background animate-fadeIn">
      <Card className="w-full max-w-md bg-card text-card-foreground shadow-lg rounded-xl p-6">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-serif mb-2">
            Create Account
          </CardTitle>
          <p className="text-muted-foreground">
            Join us and start your journey
          </p>
        </CardHeader>
        <CardContent className="mt-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Username */}
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <Input
                  id="username"
                  placeholder="Your username"
                  {...register('username')}
                  className="pl-10"
                />
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
              </div>
              {errors.username && (
                <p className="text-destructive text-sm mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  {...register('email')}
                  className="pl-10"
                />
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
              </div>
              {errors.email && (
                <p className="text-destructive text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type="password"
                  placeholder="Your password"
                  {...register('password')}
                  className="pl-10"
                />
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
              </div>
              {errors.password && (
                <p className="text-destructive text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Role */}
            {/* Role */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="becomeSeller"
                  className="w-4 h-4"
                  checked={watch('role') === 'SELLER'}
                  onChange={(e) =>
                    setValue('role', e.target.checked ? 'SELLER' : 'CUSTOMER')
                  }
                />
                <Label htmlFor="becomeSeller" className="cursor-pointer">
                  Become a Seller
                </Label>
              </div>
              {errors.role && (
                <p className="text-destructive text-sm mt-1">
                  {errors.role.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Sign Up
            </Button>
          </form>

          <div className="text-center mt-4 text-sm text-muted-foreground">
            Already have an account?{' '}
            <a href="/auth/login" className="text-accent hover:underline">
              Login
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;
