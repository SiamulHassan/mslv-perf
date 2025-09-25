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
	categoryId?: string;
};

const ProductModal = ({ id, name, images, discount, regularPrice, sellPrice, rating, setIsOpen, categoryId }: Props) => {
	return (
		<Flex className='flex-col lg:flex-row gap-10 pb-4 w-full'>
			<ImageArea image={images} />
			<ProductDetails id={id} name={name} images={images} discount={discount} regularPrice={regularPrice} sellPrice={sellPrice} rating={rating} setIsOpen={setIsOpen} categoryId={categoryId} />
		</Flex>
	);
};

export default ProductModal;
