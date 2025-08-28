import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import TermsConditionCompo from '@/components/termsConditionCompo';
import React from 'react';

type Props = {};

const page = (props: Props) => {
	return (
		<Layout>
			<Container>
				<TermsConditionCompo />
			</Container>
		</Layout>
	);
};

export default page;
