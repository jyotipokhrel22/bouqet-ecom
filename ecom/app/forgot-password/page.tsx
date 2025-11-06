'use client';

import { ForgotPasswordContainer } from '@/components/auth/forgot-password-container';
import { Footer } from '@/components/footer';

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-background">
      <ForgotPasswordContainer />
      <Footer />
    </main>
  );
}
