'use client';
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
import getAll from '@/lib/ssr/getAll';
import { Cat } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { CgNotes } from 'react-icons/cg';
// const data = [...cartData['New Arrivals']];
type Props = {
	allProductsData?: any[];
};
const CategoryIdPage = ({ allProductsData = [] }: Props) => {
	// console.log('cate id page allProductsData', allProductsData);
	const [selectedFilters, setSelectedFilters] = useState<{
		[key: string]: string[];
	}>({});
	const [priceRange, setPriceRange] = useState({ min: '349', max: '5549' });
	const [isLoading, setIsLoading] = useState(false);
	const [products, setProducts] = useState<any[]>([]);
	const [totalProducts, setTotalProducts] = useState(0);
	const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

	useEffect(() => {
		const filtered = allProductsData.filter((item: any) => {
			// ✅ Price filter
			const inPriceRange =
				Number(item.sellPrice) >= Number(priceRange.min) &&
				Number(item.sellPrice) <= Number(priceRange.max);

			if (!inPriceRange) return false;

			// ✅ Attribute filters (SIZE, COLOR, etc.)
			return Object.entries(selectedFilters).every(([key, values]) => {
				if (!values.length) return true;

				if (key === 'SIZE') {
					// check if any selected size is in item's size array
					return values.some((val: string) => item.size.includes(val));
				}

				if (key === 'COLOR') {
					// check if any selected color is in item's color array
					return values.some((val: string) => item.color.includes(val));
				}

				return true;
			});
		});

		setProducts(filtered);
		setTotalProducts(filtered.length);
	}, [selectedFilters, priceRange, allProductsData]);

	// ✅ Always render filtered list if priceRange or filters applied
	const isFilterApplied =
		Object.keys(selectedFilters).length > 0 ||
		priceRange.min !== '349' ||
		priceRange.max !== '5549';

	const displayProducts = isFilterApplied ? products : allProductsData;
	return (
		<Container>
			<div className='grid grid-cols-1 lg:grid-cols-[260px_minmax(375px,_1fr)] gap-x-4 mt-8'>
				<div className='w-full h-full hidden lg:block'>
					<ShopPageSidebar
						priceRange={priceRange}
						setPriceRange={setPriceRange}
						isLoading={isLoading}
						setIsLoading={setIsLoading}
						selectedFilters={selectedFilters}
						setSelectedFilters={setSelectedFilters}
						// ✅ products not needed here anymore
						products={products}
						setProducts={setProducts}
						totalProducts={totalProducts}
						setTotalProducts={setTotalProducts}
					/>
				</div>
				{/* mobile version shop page sidebar */}
				<FilterMobile
					priceRange={priceRange}
					setPriceRange={setPriceRange}
					selectedFilters={selectedFilters}
					setSelectedFilters={setSelectedFilters}
					products={products}
					setProducts={setProducts}
					totalProducts={totalProducts}
					setTotalProducts={setTotalProducts}
				/>

				<div>
					<CategoryBadges
						className='bg-arrivalPageTag'
						// iconColor='text-arrivalPageTag'
						label={'New Arrivals'}
						icon={<CgNotes />}
					/>
					{/* Product list */}
					<div className='product-card mb-section'>
						<div
							className={
								viewMode === 'grid'
									? 'grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-6 gap-y-10'
									: 'flex flex-col gap-6'
							}
						>
							{displayProducts.length > 0 ? (
								displayProducts.map((item: any) => (
									<ShopProductCard
										key={item.id}
										id={item.id}
										name={item.name}
										images={item.images}
										discount={item.discount}
										rating={item.rating}
										regularPrice={item.regularPrice}
										sellPrice={item.sellPrice}
										gridColDesign={
											viewMode === 'grid'
												? 'flex-col'
												: 'flex-col sm:flex-row gap-4 lg:gap-10'
										}
										gridColExtraDesign={
											viewMode === 'grid'
												? 'justify-center text-center'
												: 'text-center sm:text-start justify-start'
										}
										gridColBtnDesign={viewMode !== 'grid' && 'sm:w-fit'}
									/>
								))
							) : (
								<p className='text-gray-500 text-center col-span-full'>
									No products found.
								</p>
							)}
						</div>
					</div>
					{/* <div className='product-card mt-12'>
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
						</div> */}
					{/* pagination */}
					<div className='py-18'>
						<Pagination currentPage={1} totalPages={10} />
					</div>
				</div>
			</div>
		</Container>
	);
};

export default CategoryIdPage;
