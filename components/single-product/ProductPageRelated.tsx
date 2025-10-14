'use client';
import React from 'react';
import { ShopProductCard } from '../reusables';
// import cartData from '@/app/api/fakeApi/cartData';
import { useGetAllQuery, useGetByIdQuery } from '@/store/services/commonApi';
//  Last Updated: 09-08-2023
// const data = [...cartData['New Arrivals'], ...cartData['Upcoming Stock']];

const ProductPageRelated = ({ id }: any) => {
	// console.log('produt id::::::::', id);
	const { data, isLoading } = useGetByIdQuery({
		path: 'products/related',
		id: id,
	});
	if (data?.doc?.length === 0)
		return (
			<section className='mt-10'>
				{isLoading ? (
					'Loading...'
				) : (
					<div>
						<h1 className='text-2xl font-bold text-[#00000099] pb-2 border-b-2 border-[#00000088]'>
							Relatred Product
						</h1>
						<p>No related products</p>
					</div>
				)}
			</section>
		);
	// console.log('related products::', data);
	return (
		<section className='mt-10'>
			<h1 className='text-2xl font-bold text-[#00000099] pb-2 border-b-2 border-[#00000088]'>
				Relatred Product
			</h1>

			<div className='grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-6 gap-y-10 mt-6 lg:px-20'>
				{data?.doc?.slice(0, 6)?.map((item: any, index: number) => (
					<ShopProductCard
						key={index}
						name={item.name}
						images={item.images}
						discount={item.discount}
						rating={item.ratingAverage}
						regularPrice={item.regularPrice}
						sellPrice={item.sellPrice}
						gridColDesign='flex-col'
						gridColExtraDesign='justify-center text-center'
					/>
				))}
			</div>
		</section>
	);
};

export default ProductPageRelated;
