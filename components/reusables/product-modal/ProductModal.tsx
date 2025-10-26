import React from 'react';
import Flex from '../Flex';
import { ImageArea, ProductDetails } from './index';

type Props = {
	id?: string;
	name: string;
	images: any;
	discount?: number;
	regularPrice?: number;
	sellPrice?: number;
	rating?: number;
	setIsOpen?: any;
	categoryId?: any;
	ratingAverage?: any;
	ratingCount?: any;
	size?: any;
	color?: any;
	sizeChart?: any;
};
// ratingAverage={ratingAverage ?? 0} // ✅ pass correct field
// 						ratingCount={ratingCount ?? 0} // ✅ pass correct field
// 						sellPrice={sellPrice}
// 						categoryId={categoryId}
// 						size={size}
// 						color={color}
const ProductModal = ({
	id,
	name,
	images,
	discount,
	regularPrice,
	sellPrice,
	rating,
	setIsOpen,
	categoryId,
	ratingAverage,
	ratingCount,
	size,
	color,
	sizeChart
}: Props) => {
	return (
		<Flex className='flex-col lg:flex-row gap-10 pb-4 w-full'>
			<ImageArea image={images} />
			<ProductDetails
				id={id}
				name={name}
				images={images}
				discount={discount}
				regularPrice={regularPrice}
				sellPrice={sellPrice}
				// rating={rating}
				setIsOpen={setIsOpen}
				categoryId={categoryId}
				ratingAverage={ratingAverage}
				ratingCount={ratingCount}
				size={size}
				color={color}
				sizeChart={sizeChart}
			/>
		</Flex>
	);
};

export default ProductModal;
