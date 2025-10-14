'use client';

import dynamic from 'next/dynamic';

// ✅ This import disables SSR safely in client land
const ProfileCompo = dynamic(() => import('@/components/profile'), { ssr: false });

export default function ProfileClient() {
  return <ProfileCompo />;
}
