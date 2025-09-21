import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import SingleProduct from '@/components/single-product/SingleProduct';
import React from 'react';

const SingleProductPage = async ({ params }: any) => {
	const slug = await params.slug;
	// console.log("slug", slug)
	return (
		<Layout>
			<Container className="pt-10 mb-section">
				<SingleProduct id={slug} />
			</Container>
		</Layout>
	);
};

export default SingleProductPage;
