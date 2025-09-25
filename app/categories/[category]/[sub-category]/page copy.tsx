import cartData from '@/app/api/fakeApi/cartData';
import {
	Container,
	FilterMobile,
	GetSlug,
	ShopPageSidebar,
	ShopProductCard,
} from '@/components';
import Layout from '@/components/layout/Layout';
import React, { useState } from 'react';
const data = [...cartData['New Arrivals'], ...cartData['Upcoming Stock']];
const page = () => {
	return (
		<Layout>
			<Container>
				<div className='grid grid-cols-1 lg:grid-cols-[260px_minmax(375px,_1fr)] gap-x-4 mt-8'>
					<div className='w-full h-full hidden lg:block'>
						{/* <ShopPageSidebar /> */}
					</div>
					<div className='mb-4 lg:hidden'>
						<GetSlug />
					</div>
					{/* mobile version shop page sidebar */}
					{/* <FilterMobile /> */}
					<div>
						{/* slug title */}
						<div className='hidden lg:block'>
							<GetSlug />
						</div>

						<div className='product-card lg:mt-12 mb-14'>
							<div className='grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-6 gap-y-10'>
								{data?.map(item => (
									// <ShopProductCard
									// 	key={item.id}
									// 	title={item.title}
									// 	image={item.image}
									// 	discount={item.discount}
									// 	rating={item.rating}
									// 	price={item.price}
									// 	oldPrice={item.oldPrice}
									// />
									<ShopProductCard
										key={item.id}
										name={item.title}
										images={item.image}
										discount={item.discount}
										rating={item.rating}
										regularPrice={item.price}
										sellPrice={item.oldPrice}
										gridColDesign={'flex-col'}
										gridColExtraDesign={'justify-center text-center'}
									/>
								))}
							</div>
						</div>
						{/* pagination */}
					</div>
				</div>
			</Container>
		</Layout>
	);
};

export default page;
