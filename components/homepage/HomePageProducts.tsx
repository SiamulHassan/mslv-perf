import React from 'react';

import { BsArrowRight } from 'react-icons/bs';
import { Flex, ProductCards } from '../reusables';
import Link from 'next/link';

type dataProps = {
	link?: string;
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

const HomePageProducts = ({ data, link }: dataProps) => {
	return (
		<>
			<div className='grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6'>
				{data?.map(item => (
					<ProductCards
						key={item.id}
						title={item.title}
						image={item.image}
						discount={item?.discount}
						rating={item.rating}
						price={item.price}
						oldPrice={item.oldPrice}
					/>
				))}
			</div>

			<Flex className='justify-end w-full my-8 font-primary'>
				<Link
					href={link || '/'}
					className='cursor-pointer hover:text-[#009f9f] hover:opacity-100 flex items-center gap-2 font-normal text-[24px] opacity-50'
				>
					View More <BsArrowRight />
				</Link>
			</Flex>
		</>
	);
};

export default HomePageProducts;
