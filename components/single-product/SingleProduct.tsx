import React from 'react';
import { Container } from '../reusables';
import ProductCartTop from './ProductCartTop';
import ProductCartInfos from './ProductCartInfos';
import Layout from '../layout/Layout';

const SingleProduct = () => {
	return (
		<div>
			<ProductCartTop />
			<ProductCartInfos />
		</div>
	);
};

export default SingleProduct;
