import { AdminGuard, CommonHeading, PageLayout } from '@/components';
import { CategoryTable } from '@/components/category';
import React from 'react';

const page = () => {
	return (
		<AdminGuard>
			<PageLayout>
				<CommonHeading headName='Category' />
                <CategoryTable />
			</PageLayout>
		</AdminGuard>
	);
};

export default page;
