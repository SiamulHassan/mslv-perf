import cartData from '@/app/api/fakeApi/cartData';
import {
	CategoryBadges,
	Container,
	FilterMobile,
	Pagination,
	ShopPageSidebar,
	ShopProductCard,
} from '@/components';
import Layout from '@/components/layout/Layout';
import React from 'react';
import { CgNotes } from 'react-icons/cg';
const data = [...cartData['New Arrivals']];
const page = () => {
	return (
		<Layout>
			<Container>
				<div className='grid grid-cols-1 lg:grid-cols-[260px_minmax(375px,_1fr)] gap-x-4 mt-8'>
					<div className='w-full h-full hidden lg:block'>
						<ShopPageSidebar />
					</div>
					{/* mobile version shop page sidebar */}
					<FilterMobile />

					<div>
						<CategoryBadges
							className='bg-arrivalPageTag'
							iconColor='text-arrivalPageTag'
							label={'New Arrivals'}
							icon={<CgNotes />}
						/>
						<div className='product-card mt-12'>
							<div className='grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-6 gap-y-10'>
								{data?.map(item => (
									<ShopProductCard
										key={item.id}
										name={item.title}
										image={item.image}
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
						<div className='py-18'>
							<Pagination currentPage={1} totalPages={10} />
						</div>
					</div>
				</div>
			</Container>
		</Layout>
	);
};

export default page;
