import { Footer } from '@/components/footer';
import { ProfileContainer } from '@/components/profile/profile-container';
import { UserDataType } from '@/lib/types';
import { cookies } from 'next/headers';

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const rawUser = cookieStore.get('user')?.value;
  const userData = rawUser ? (JSON.parse(rawUser) as UserDataType) : null;
  return (
    <main className="min-h-screen bg-background">
      <ProfileContainer userData={userData} />
      <Footer />
    </main>
  );
}
