import React from 'react';
import { Container, Flex } from '../reusables';
import ProductImageArea from './ProductImageArea';
import ProductCartDetails from './ProductCartDetails';

const ProductCartTop = ({ data }: any) => {
	// console.log('data product with rating:', data);
	return (
		<Flex className='flex-col lg:flex-row items-center lg:items-start gap-10 xl:gap-40 pb-10 border-b-2 border-[#00000066]'>
			<ProductImageArea data={data} />
			<ProductCartDetails data={data} />
		</Flex>
	);
};

export default ProductCartTop;
// This is the summary version RATTING
{
	/* <div className='flex items-center gap-2'>
  <div className='text-yellow-500'>
    {'★'.repeat(Math.round(product.ratingAverage || 0))}{' '}
    <span className='text-gray-400'>
      {'★'.repeat(5 - Math.round(product.ratingAverage || 0))}
    </span>
  </div>
  <span className='text-sm text-gray-600'>
    {product.ratingAverage?.toFixed?.(2) ?? '0.00'} ({product.ratingCount ?? 0})
  </span>
</div> */
}
