import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { FeaturedCollections } from '@/components/featured-collections';
import { TestimonialsSection } from '@/components/testimonials-section';
import { NewsletterSection } from '@/components/newsletter-section';
import { Footer } from '@/components/footer';
import { cookies } from 'next/headers';
import { UserDataType } from '@/lib/types';

export default async function Home() {
  const cookieStore = await cookies();
  const rawUser = cookieStore.get('user')?.value;
  const userData = rawUser ? (JSON.parse(rawUser) as UserDataType) : null;
  const token = cookieStore.get('token')?.value ?? null;

  return (
    <main className="min-h-screen bg-background">
      <Header userData={userData} token={token} />
      <HeroSection />
      <AboutSection />
      <FeaturedCollections />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
