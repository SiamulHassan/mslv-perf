import { AdminGuard, PageLayout } from '@/components';
import React from 'react';

const page = () => {
	return (
		<AdminGuard>
			<PageLayout>
				<p>df</p>
				{/* <CategoryTable /> */}
			</PageLayout>
		</AdminGuard>
	);
};

export default page;
