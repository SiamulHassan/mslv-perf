import React from 'react';
import Flex from '../Flex';
import { ImageArea, ProductDetails } from './index';

const ProductModal = () => {
	return (
		<Flex className='flex-col lg:flex-row gap-10 pb-4 w-full'>
			<ImageArea />
			<ProductDetails />
		</Flex>
	);
};

export default ProductModal;
