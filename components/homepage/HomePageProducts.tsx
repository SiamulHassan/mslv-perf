import React from 'react';

import { BsArrowRight } from 'react-icons/bs';
import { Flex, ProductCards } from '../reusables';

type dataProps = {
	data?: Array<{
		id: number;
		title: string;
		image: string;
		discount?: number;
		rating: number;
		price: number;
		oldPrice?: number;
	}>;
};

const HomePageProducts = ({ data }: dataProps) => {
	return (
		<>
			<Flex className='justify-between gap-4 flex-wrap mt-6'>
				{data?.map(item => (
					<ProductCards
						key={item.id}
						title={item.title}
						image={item.image}
						discount={item.discount}
						rating={item.rating}
						price={item.price}
						oldPrice={item.oldPrice}
					/>
				))}
			</Flex>

			<Flex className='justify-end w-full my-15 font-primary'>
				<a
					href='#'
					className='cursor-pointer hover:text-[#00d0b0] flex items-center gap-2 text-xl opacity-50'
				>
					View More <BsArrowRight />
				</a>
			</Flex>
		</>
	);
};

export default HomePageProducts;
