import { Container } from '@/components';
import BulkOrderCompo from '@/components/bulk-order';
import Layout from '@/components/layout/Layout';
import React from 'react';

type Props = {};

const page = (props: Props) => {
	return (
		<Layout>
			<Container>
				<BulkOrderCompo />
			</Container>
		</Layout>
	);
};

export default page;
