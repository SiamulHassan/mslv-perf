import { Suspense } from 'react';
import Layout from '@/components/layout/Layout';
import { Container } from '@/components';
import OrderTrackClient from '@/components/orderTrackCompo/OrderTrackClient';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

export default function OrderTrackPage() {
	return (
		<Layout>
			<Container>
				<Suspense
					fallback={
						<div className='py-20 text-center'>Loading order tracking...</div>
					}
				>
					<OrderTrackClient />
				</Suspense>
			</Container>
		</Layout>
	);
}
