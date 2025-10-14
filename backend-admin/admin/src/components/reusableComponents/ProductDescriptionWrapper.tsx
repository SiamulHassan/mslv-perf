// @typescript-eslint/no-explicit-any
'use client';
import React from 'react';
import ProductDescription from '../add-product/ProductDescription';

const ProductDescriptionWrapper = ({ productForm, setProductForm }: any) => {
	return (
		<ProductDescription
			productForm={productForm}
			setProductForm={setProductForm}
		/>
	);
};

export default ProductDescriptionWrapper;
