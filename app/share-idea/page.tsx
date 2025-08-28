import Layout from '@/components/layout/Layout';
import ShareIdeaCompo from '@/components/shareIdea';
import React from 'react';

type Props = {};

const page = (props: Props) => {
	return (
		<Layout>
			<ShareIdeaCompo />
		</Layout>
	);
};

export default page;
