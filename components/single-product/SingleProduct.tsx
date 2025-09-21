'use client';
import React from 'react';
import ProductCartTop from './ProductCartTop';
import ProductCartInfos from './ProductCartInfos';
import ProductPageRelated from './ProductPageRelated';
import { useGetByIdQuery, useGetSingleProductQuery } from '@/store/services/commonApi';

type SingleProductProps = {
	id: any
}

const SingleProduct = ({ id }: SingleProductProps) => {
	console.log(id)
	const { data } = useGetSingleProductQuery(id);
	// const data = useGetByIdQuery({ path: 'products', id })
	// console.log('data ;;;;;;;', data)
	return (
		<div>
			<ProductCartTop data={data} />
			<ProductCartInfos data={data} />
			<ProductPageRelated />
		</div>
	);
};

export default SingleProduct;
