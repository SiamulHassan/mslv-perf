import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import LoginCompo from '@/components/login';
import React from 'react';

const page = () => {
	return (
		<Layout>
			<Container>
				<LoginCompo />
			</Container>
		</Layout>
	);
};

export default page;
