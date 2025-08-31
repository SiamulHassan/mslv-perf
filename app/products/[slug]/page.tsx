import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import { ProductCartInfos, ProductCartTop } from '@/components/single-product';
import SingleProduct from '@/components/single-product/SingleProduct';
import React from 'react';

const SingleProductPage = () => {
	return (
		<Layout>
			<Container className='py-10'>
				<ProductCartTop />
				<ProductCartInfos />
			</Container>
		</Layout>
	);
};

export default SingleProductPage;
