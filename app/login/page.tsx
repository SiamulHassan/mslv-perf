import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import LoginCompo from '@/components/loginCompo';
import React from 'react';

type Props = {};

const page = (props: Props) => {
	return (
		<Layout>
			<Container>
				<LoginCompo />
			</Container>
		</Layout>
	);
};

export default page;
