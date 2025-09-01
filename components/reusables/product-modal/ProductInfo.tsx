import React from 'react';
import Flex from '../Flex';

const ProductInfo = () => {
	return (
		<Flex className='flex-col sm:flex-row border-t-2 border-[#00000088] pt-6'>
			<Flex className='items-center gap-1 sm:pr-5 sm:border-r border-[#00000044]'>
				<span className='text-gray-600'>Product Code:</span>
				<div className='font-medium'>1001</div>
			</Flex>
			<Flex className='items-center gap-1 sm:px-5  sm:border-r border-[#00000044]'>
				<span className='text-gray-600'>Stock:</span>
				<div className={`font-medium text-green-600`}>Available</div>
			</Flex>
			<Flex className='items-center gap-1 sm:px-5  sm:border-r border-[#00000044]'>
				<span className='text-gray-600'>Purchase:</span>
				<div className='font-medium'>102</div>
			</Flex>
		</Flex>
	);
};

export default ProductInfo;
