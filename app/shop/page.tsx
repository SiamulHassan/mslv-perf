"use client";
import { Container, Flex, ShopProductCard } from '@/components';
import Layout from '@/components/layout/Layout';
import React from 'react';
import cartData from '../api/fakeApi/cartData';
import { FilterMobile, ShopPageSidebar } from '@/components/shop-page';
const data = [...cartData['New Arrivals'], ...cartData['Upcoming Stock']];
import { RiLayoutGrid2Fill } from "react-icons/ri";
import { FaThList } from "react-icons/fa";

const ShopPage = () => {
	const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');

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
						{/* <img
							src='/locals/shop/shop-banner.png'
							alt='shop-banner'
							className='w-full h-[300px] md:h-[480px]'
						/> */}

						<Flex className='py-12 justify-between'>
							<Flex className='gap-4 items-center text-[#00000077]'>
								<p>Sort by : </p>
								<select name="" id="" className='border border-[#00000044] rounded-sm outline-none'>
									<option hidden value="">Default Sorting</option>
									<option value="newArrival">New Arrival</option>
									<option value="bestSelling">Best Selling</option>
									<option value="customerChoice">Customer Choice</option>
								</select>
							</Flex>

							<Flex className='gap-2 items-center text-[#00000077]'>
								<p>Show : </p>
								<select name="" id="" className='border border-[#00000044] rounded-sm outline-none'>
									<option hidden value="">12</option>
									<option value="newArrival">20</option>
									<option value="bestSelling">25</option>
								</select>

								<RiLayoutGrid2Fill
									onClick={() => setViewMode('grid')}
									className={`p-[2px] border rounded-sm text-[28px] cursor-pointer ${
										viewMode === 'grid' ? 'border-black text-black' : 'border-[#00000077] text-[#00000099]'
									}`}
								/>
								<FaThList
									onClick={() => setViewMode('list')}
									className={`p-[2px] border rounded-sm text-[28px] cursor-pointer ${
										viewMode === 'list' ? 'border-black text-black' : 'border-[#00000077] text-[#00000099]'
									}`}
								/>
							</Flex>
						</Flex>

						<div className='product-card mb-section'>
							{/* <HomePageProducts
								data={(cartData['New Arrivals'], cartData['Upcoming Stock'])}
							/> */}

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
					</div>
				</div>
			</Container>
		</Layout>
	);
};

export default ShopPage;
