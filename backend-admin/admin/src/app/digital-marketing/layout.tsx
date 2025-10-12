"use client";
import { PageLayout } from "@/components";
import DigitalMarkeitngTopNavbar from "@/components/digital-marketing/DigitalMarkeitngTopNavbar";

export default function DigitalMarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageLayout>
      <DigitalMarkeitngTopNavbar />
      {children}
    </PageLayout>
  );
}
