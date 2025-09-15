import { Container } from '@/components';
import BulkOrderCompo from '@/components/bulk-order';
import Layout from '@/components/layout/Layout';
import React from 'react';

const page = () => {
	return (
		<Layout>
			<Container>
				<BulkOrderCompo />
			</Container>
		</Layout>
	);
};

export default page;
