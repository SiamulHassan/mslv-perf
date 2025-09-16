import React from 'react';
import { Container, Flex } from '../reusables';
import ProductImageArea from './ProductImageArea';
import ProductCartDetails from './ProductCartDetails';

const ProductCartTop = ({data} : any) => {
	return (
		<Flex className='flex-col lg:flex-row items-center lg:items-start gap-10 xl:gap-40 pb-10 border-b-2 border-[#00000066]'>
			<ProductImageArea data={data} />
			<ProductCartDetails data={data} />
		</Flex>
	);
};

export default ProductCartTop;
