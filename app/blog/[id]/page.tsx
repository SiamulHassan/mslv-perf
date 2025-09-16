import BlogPageCompo from '@/components/blog-details';
import React from 'react';
import Layout from '@/components/layout/Layout';

type Props = {
	params: any;
}

const page = async ({ params }: Props) => {

	return (
		<Layout>
			<BlogPageCompo params={await params} />
		</Layout>
	);
};

export default page;
