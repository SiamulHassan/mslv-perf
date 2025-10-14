import {  PageLayout } from '@/components';
import { ExtraTopNav } from '@/components/general-settings';

export default function GeneralSettingsLayout({ children }: { children: React.ReactNode }) {
  return (
      <PageLayout>
        <ExtraTopNav />
        {children}
      </PageLayout>
  );
}
