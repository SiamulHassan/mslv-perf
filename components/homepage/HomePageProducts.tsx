'use client';
import React from 'react';

import { BsArrowRight } from 'react-icons/bs';
import { Flex, ProductCards } from '../reusables';
import Link from 'next/link';
import { useGetAllQuery } from '@/store/services/commonApi';

type dataProps = {
	link?: string;
	data?: any[];
	item?:any
};
const HomePageProducts = ({ data, link,item }: dataProps) => {
	// const collectionProducts = useGetAllQuery({
	// 	path: 'products',
	// 	filters: { collectionName: item?.name },
	// });
	// console.log('all products of the colelctin::', collectionProducts);
	
	return (
		<>
			<div className='grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6'>
				{data?.map(item => (
					<ProductCards
						key={item.id}
						id={item.id}
						name={item.name}
						images={item.images}
						discount={item?.discount}
						rating={item.rating}
						regularPrice={item.regularPrice}
						sellPrice={item.sellPrice}
						categoryId={item.categoryId}
					/>
				))}
			</div>

			<Flex className='justify-end w-full my-8 font-primary'>
				<Link
					href={link || '/'}
					className='cursor-pointer hover:text-[#009f9f] hover:opacity-100 flex items-center gap-2 font-normal text-xl opacity-50'
				>
					View More <BsArrowRight />
				</Link>
			</Flex>
		</>
	);
};

export default HomePageProducts;
