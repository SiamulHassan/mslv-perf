import { Container, ShopProductCard } from '@/components';
import Layout from '@/components/layout/Layout';
import React from 'react';
import cartData from '../api/fakeApi/cartData';
import { ShopPageSidebar } from '@/components/shop-page';
const data = [...cartData['New Arrivals'], ...cartData['Upcoming Stock']];
const ShopPage = () => {
	return (
		<Layout>
			<Container>
				<div className='grid grid-cols-[260px_minmax(375px,_1fr)] gap-x-4 mt-8 mb-12'>
					<div className='w-full h-full'>
						<ShopPageSidebar />
					</div>
					<div>
						<img
							src='/locals/shop/shop-banner.png'
							alt='shop-banner'
							className='w-full h-[480px]'
						/>
						<div className='product-card mt-6'>
							{/* <HomePageProducts
								data={(cartData['New Arrivals'], cartData['Upcoming Stock'])}
							/> */}

							<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10'>
								{data?.map(item => (
									<ShopProductCard
										key={item.id}
										title={item.title}
										image={item.image}
										discount={item.discount}
										rating={item.rating}
										price={item.price}
										oldPrice={item.oldPrice}
									/>
								))}
							</div>
						</div>
					</div>
				</div>
			</Container>
		</Layout>
	);
};

export default ShopPage;
