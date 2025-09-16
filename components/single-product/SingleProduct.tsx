'use client';
import React from 'react';
import ProductCartTop from './ProductCartTop';
import ProductCartInfos from './ProductCartInfos';
import ProductPageRelated from './ProductPageRelated';
import { useGetSingleProductQuery } from '@/store/services/commonApi';

const SingleProduct = ({ id }: any) => {
	const { data } = useGetSingleProductQuery(id);
	
	return (
		<div>
			<ProductCartTop data={data} />
			<ProductCartInfos data={data} />
			<ProductPageRelated />
		</div>
	);
};

export default SingleProduct;
