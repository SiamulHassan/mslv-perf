'use client';

import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';
import {
	AddCustomerTable,
	CustomerCardSection,
	CustomerInfo,
	PageLayout,
} from '@/components';
import { PaymentBox } from '@/components/customer';

export default function AddCustomerPage() {
	return (
		<AdminGuard>
			<PageLayout>
				<PermissionGurd permission={['order_management']}>
					<div className='min-h-screen space-y-4'>
						{/* Customer Info Section */}
						<CustomerInfo />

						{/* payment */}
						<PaymentBox />

						{/* Customer Cards Section */}
						<CustomerCardSection />

						{/* Customer Table Section */}
						<AddCustomerTable />
					</div>
				</PermissionGurd>
			</PageLayout>
		</AdminGuard>
	);
}
