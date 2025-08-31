import cartData from '@/app/api/fakeApi/cartData';
import {
	Container,
	GetSlug,
	ShopPageSidebar,
	ShopProductCard,
} from '@/components';
import Layout from '@/components/layout/Layout';
import React from 'react';
const data = [...cartData['New Arrivals'], ...cartData['Upcoming Stock']];
const page = () => {
	return (
		<Layout>
			<Container>
				<div className='grid grid-cols-[260px_minmax(375px,_1fr)] gap-x-4 mt-8'>
					<div className='w-full h-full'>
						<ShopPageSidebar />
					</div>
					<div>
						{/* slug title */}
						<GetSlug />

						<div className='product-card mt-12'>
							<div className='grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-6 gap-y-10'>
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
						{/* pagination */}
					</div>
				</div>
			</Container>
		</Layout>
	);
};

export default page;
