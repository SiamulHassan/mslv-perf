import React from 'react';
import CategoryTable from '@/components/category/CategoryTabe';
import { AdminGuard, PageLayout } from '@/components';

const page = () => {
	return (
		<AdminGuard>
			<PageLayout>
				<CategoryTable />
			</PageLayout>
		</AdminGuard>
	);
};

export default page;
