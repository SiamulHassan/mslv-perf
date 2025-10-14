import { AdminGuard, PageLayout } from '@/components';
import CmsComponent from '@/components/cms';
import React from 'react';

const page = () => {
	return (
		<AdminGuard>
			<PageLayout>
				<CmsComponent />
			</PageLayout>
		</AdminGuard>
	);
};

export default page;
