'use client';

import type React from 'react';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ForgotPasswordOTP } from './forgot-password-otp';

type Step = 'email' | 'otp' | 'success';

export function ForgotPasswordContainer() {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email) {
        setStep('otp');
        setIsLoading(false);
      } else {
        setError('Please enter a valid email address');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleOTPSuccess = () => {
    setStep('success');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 py-12 px-4 md:px-8 flex items-center justify-center">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </motion.div>

        {/* Email Step */}
        {step === 'email' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="border-border">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <CardTitle className="font-serif text-2xl">
                  Forgot Password?
                </CardTitle>
                <CardDescription>
                  Enter your email address and we'll send you a code to reset
                  your password
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Sending...' : 'Send Reset Code'}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground">
                    Remember your password?{' '}
                    <Link
                      href="/login"
                      className="text-accent hover:underline font-medium"
                    >
                      Sign In
                    </Link>
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* OTP Step */}
        {step === 'otp' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <ForgotPasswordOTP
              email={email}
              onSuccess={handleOTPSuccess}
              onBack={() => setStep('email')}
            />
          </motion.div>
        )}

        {/* Success Step */}
        {step === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="border-border">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center"
                  >
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </motion.div>
                </div>
                <CardTitle className="font-serif text-2xl">
                  Password Reset Successful!
                </CardTitle>
                <CardDescription>
                  Your password has been reset. You can now sign in with your
                  new password.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Link href="/login" className="block">
                  <Button className="w-full">Sign In</Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
