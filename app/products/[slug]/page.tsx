import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import { ProductCartInfos, ProductCartTop } from '@/components/single-product';
import React from 'react';

const SingleProductPage = () => {
	return (
		<Layout>
			<Container className='pt-10 mb-section'>
				<ProductCartTop />
				<ProductCartInfos />
			</Container>
		</Layout>
	);
};

export default SingleProductPage;
