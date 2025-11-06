'use client';

import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock, User } from 'lucide-react';
import { signIn } from '@/app/action/auth.action';
import { toast } from 'sonner';
import { redirect } from 'next/navigation';

interface LoginFormValues {
  identifier: string;
  password: string;
}

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>();

  const onSubmit = async (data: LoginFormValues) => {
    const res = await signIn(data);
    if (!res.success) {
      return toast.error(res.message);
    }
    toast('Success login');
    redirect('/');
  };

  // Regex for email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // Regex for username validation (letters, numbers, underscore, 3-16 chars)
  const usernameRegex = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;

  return (
    <div className="flex items-center justify-center min-h-screen bg-background animate-fadeIn">
      <Card className="w-full max-w-md bg-card text-card-foreground shadow-lg rounded-xl p-6">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-serif mb-2">
            Welcome Back
          </CardTitle>
          <p className="text-muted-foreground">
            Sign in with your email or username
          </p>
        </CardHeader>
        <CardContent className="mt-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email or Username */}
            <div className="space-y-2">
              <Label htmlFor="identifier">Email or Username</Label>
              <div className="relative">
                <Input
                  id="identifier"
                  placeholder="you@example.com or username"
                  {...register('identifier', {
                    required: 'This field is required',
                    validate: (value) =>
                      emailRegex.test(value) || usernameRegex.test(value)
                        ? true
                        : 'Must be a valid email or username',
                  })}
                  className="pl-10"
                />
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
              </div>
              {errors.identifier && (
                <p className="text-destructive text-sm mt-1">
                  {errors.identifier.message}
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
                  {...register('password', {
                    required: 'Password is required',
                  })}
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

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Sign In
            </Button>
          </form>

          <div className="text-center mt-4 text-sm text-muted-foreground">
            Don't have an account?{' '}
            <a href="/auth/signup" className="text-accent hover:underline">
              Sign up
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
