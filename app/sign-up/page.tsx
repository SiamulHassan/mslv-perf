import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import RegisterCompo from '@/components/registerCompo';
import React from 'react';

type Props = {};

const page = (props: Props) => {
	return (
		<Layout>
			<Container>
				<RegisterCompo />
			</Container>
		</Layout>
	);
};

export default page;
