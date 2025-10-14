import { Suspense } from 'react';
import Layout from '@/components/layout/Layout';
import { Container } from '@/components';
import ProfileClient from '@/components/profile/ProfileClient';


export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

export default function ProfilePage() {
  return (
    <Layout>
      <Container>
        <Suspense fallback={<div className="py-20 text-center">Loading profile...</div>}>
          <ProfileClient />
        </Suspense>
      </Container>
    </Layout>
  );
}
