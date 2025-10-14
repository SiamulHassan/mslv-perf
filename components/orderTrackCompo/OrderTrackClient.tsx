'use client';

import dynamic from 'next/dynamic';

// ✅ Client-safe dynamic import
const OrderTrackCompo = dynamic(
  () => import('@/components/orderTrackCompo/OrderTrackCompo'),
  { ssr: false }
);

export default function OrderTrackClient() {
  return <OrderTrackCompo />;
}
