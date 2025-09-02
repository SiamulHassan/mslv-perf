import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import { ProductCartInfos, ProductCartTop, ProductPageRelated } from '@/components/single-product';
import React from 'react';

const SingleProductPage = () => {
	return (
		<Layout>
			<Container className='pt-10 mb-section'>
				<ProductCartTop />
				<ProductCartInfos />
				<ProductPageRelated />
			</Container>
		</Layout>
	);
};

export default SingleProductPage;
