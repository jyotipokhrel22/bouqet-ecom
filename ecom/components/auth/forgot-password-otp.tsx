'use client';

import type React from 'react';

import { useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface ForgotPasswordOTPProps {
  email: string;
  onSuccess: () => void;
  onBack: () => void;
}

export function ForgotPasswordOTP({
  email,
  onSuccess,
  onBack,
}: ForgotPasswordOTPProps) {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendCount, setResendCount] = useState(0);
  const [resendTimer, setResendTimer] = useState(0);

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit code');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (otp === '123456') {
        onSuccess();
      } else {
        setError('Invalid code. Please try again.');
        setOtp('');
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleResend = async () => {
    setError('');
    setResendCount(resendCount + 1);
    setResendTimer(60);

    // Simulate API call
    setTimeout(() => {
      const timer = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 500);
  };

  return (
    <Card className="border-border">
      <CardHeader className="text-center">
        <CardTitle className="font-serif text-2xl">
          Enter Verification Code
        </CardTitle>
        <CardDescription>
          We've sent a 6-digit code to{' '}
          <span className="font-medium text-foreground">{email}</span>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleOTPSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex justify-center">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={setOtp}
              disabled={isLoading}
            >
              <InputOTPGroup>
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <InputOTPSlot key={index} index={index} />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || otp.length !== 6}
          >
            {isLoading ? 'Verifying...' : 'Verify Code'}
          </Button>

          {/* Resend Section */}
          <div className="text-center">
            {resendTimer > 0 ? (
              <p className="text-sm text-muted-foreground">
                Resend code in{' '}
                <span className="font-medium text-foreground">
                  {resendTimer}s
                </span>
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="inline-flex items-center gap-2 text-sm text-accent hover:underline font-medium transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Resend Code
              </button>
            )}
          </div>

          {/* Back Button */}
          <button
            type="button"
            onClick={onBack}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </form>
      </CardContent>
    </Card>
  );
}
