'use client';
import { Flex, ShopProductCard } from '@/components';
import React, { useState, useEffect } from 'react';
import { FilterMobile, ShopPageSidebar } from '@/components/shop-page';
import { RiLayoutGrid2Fill } from 'react-icons/ri';
import { FaThList } from 'react-icons/fa';
import getAll from '@/lib/ssr/getAll'; // ✅ use your existing server action

type Props = {
	allProductsData?: any[];
	filters?: any;
};

const ShopComponent = ({ allProductsData = [], filters }: Props) => {
	const [selectedFilters, setSelectedFilters] = useState<{
		[key: string]: string[];
	}>({});
	const [priceRange, setPriceRange] = useState({ min: '349', max: '5549' });
	const [isLoading, setIsLoading] = useState(false);
	const [products, setProducts] = useState<any[]>(allProductsData);
	const [totalProducts, setTotalProducts] = useState(allProductsData.length);
	const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
	const [showLimit, setShowLimit] = useState<number>(25);

	// ✅ Fetch products dynamically when showLimit changes
	useEffect(() => {
		const fetchProducts = async () => {
			setIsLoading(true);
			try {
				const data = await getAll({
					path: 'products',
					limit: showLimit,
				});
				setProducts(data?.doc || []);
				setTotalProducts(data?.totalDocs || 0);
			} catch (err) {
				console.error('Error fetching limited products:', err);
			} finally {
				setIsLoading(false);
			}
		};

		// only refetch if dropdown changed (not initial render)
		if (showLimit && showLimit !== allProductsData.length) {
			fetchProducts();
		} else {
			setProducts(allProductsData);
			setTotalProducts(allProductsData.length);
		}
	}, [showLimit, allProductsData]);

	// ✅ Apply filters + price range locally (on fetched data)
	const [filteredProducts, setFilteredProducts] = useState<any[]>(products);

	useEffect(() => {
		const filtered = products.filter((item: any) => {
			const inPriceRange =
				Number(item.sellPrice) >= Number(priceRange.min) &&
				Number(item.sellPrice) <= Number(priceRange.max);
			if (!inPriceRange) return false;

			return Object.entries(selectedFilters).every(([key, values]) => {
				if (!values.length) return true;

				if (key === 'SIZE')
					return values.some((val: string) => item.size?.includes(val));
				if (key === 'COLOR')
					return values.some((val: string) => item.color?.includes(val));

				return true;
			});
		});

		setFilteredProducts(filtered);
	}, [selectedFilters, priceRange, products]);

	const isFilterApplied =
		Object.keys(selectedFilters).length > 0 ||
		priceRange.min !== '349' ||
		priceRange.max !== '5549';

	const displayProducts = isFilterApplied ? filteredProducts : products;

	return (
		<div className='grid grid-cols-1 lg:grid-cols-[260px_minmax(375px,_1fr)] gap-x-4 mt-8'>
			{/* Sidebar */}
			<div className='w-full h-full hidden lg:block'>
				<ShopPageSidebar
					priceRange={priceRange}
					setPriceRange={setPriceRange}
					isLoading={isLoading}
					setIsLoading={setIsLoading}
					selectedFilters={selectedFilters}
					setSelectedFilters={setSelectedFilters}
					products={products}
					setProducts={setProducts}
					totalProducts={totalProducts}
					setTotalProducts={setTotalProducts}
					filters={filters}
				/>
			</div>

			{/* Mobile Filter */}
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
				{/* Toolbar */}
				<Flex className='pt-2 pb-12 justify-between'>
					<Flex className='gap-2 items-end sm:items-center text-[#00000077]'>
						<Flex className='gap-2 items-center'>
							<p>Show :</p>
							<select
								className='border border-[#00000044] rounded-sm outline-none px-2 py-1'
								value={showLimit}
								onChange={e => setShowLimit(Number(e.target.value))}
							>
								<option value={25}>25</option>
								<option value={50}>50</option>
								<option value={100}>100</option>
							</select>
						</Flex>
						<Flex className='gap-2'>
							<RiLayoutGrid2Fill
								onClick={() => setViewMode('grid')}
								className={`p-[2px] border rounded-sm text-[28px] cursor-pointer ${
									viewMode === 'grid'
										? 'border-black text-black'
										: 'border-[#00000077] text-[#00000099]'
								}`}
							/>
							<FaThList
								onClick={() => setViewMode('list')}
								className={`p-[2px] border rounded-sm text-[28px] cursor-pointer ${
									viewMode === 'list'
										? 'border-black text-black'
										: 'border-[#00000077] text-[#00000099]'
								}`}
							/>
						</Flex>
					</Flex>
				</Flex>

				{/* Product list */}
				<div className='product-card mb-section'>
					{isLoading ? (
						<p className='text-center text-gray-500 py-10'>
							Loading products...
						</p>
					) : (
						<div
							className={
								viewMode === 'grid'
									? 'grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-10'
									: 'flex flex-col gap-6'
							}
						>
							{displayProducts.length > 0 ? (
								displayProducts.map((item: any) => (
									<ShopProductCard
										key={item.id}
										name={item.name}
										images={item.images}
										discount={item?.discount}
										ratingAverage={item.ratingAverage ?? 0}
										ratingCount={item.ratingCount ?? 0}
										regularPrice={item.regularPrice}
										sellPrice={item.sellPrice}
										categoryId={item.categoryId}
										size={item.size}
										color={item.color}
										id={item.id}
										sizeChart={item.sizeChart}
										viewMode={viewMode}
										gridColDesign={
											viewMode === 'grid'
												? 'flex-col sm:w-fit'
												: 'flex-col sm:flex-row w-full'
										}
										gridColExtraDesign={
											viewMode === 'grid'
												? 'justify-center text-center'
												: 'text-center sm:text-start justify-center sm:justify-start'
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
					)}

					{/* Product count */}
					<p className='text-sm text-gray-500 mt-6 text-center'>
						Showing {displayProducts.length} of {totalProducts} products
					</p>
				</div>
			</div>
		</div>
	);
};

export default ShopComponent;

/////////////////////// version 1
// 'use client';
// import { Flex, ShopProductCard } from '@/components';
// import React, { useState, useEffect } from 'react';
// import { FilterMobile, ShopPageSidebar } from '@/components/shop-page';
// import { RiLayoutGrid2Fill } from 'react-icons/ri';
// import { FaThList } from 'react-icons/fa';

// type Props = {
// 	allProductsData?: any;
// 	filters?: any;
// };

// const ShopComponent = ({ allProductsData = [], filters }: Props) => {
// 	// console.log('all products:::', allProductsData);
// 	const [selectedFilters, setSelectedFilters] = useState<{
// 		[key: string]: string[];
// 	}>({});
// 	const [priceRange, setPriceRange] = useState({ min: '349', max: '5549' });
// 	const [isLoading, setIsLoading] = useState(false);
// 	const [products, setProducts] = useState<any[]>([]);
// 	const [totalProducts, setTotalProducts] = useState(0);
// 	const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

// 	useEffect(() => {
// 		const filtered = allProductsData.filter((item: any) => {
// 			// ✅ Price filter
// 			const inPriceRange =
// 				Number(item.sellPrice) >= Number(priceRange.min) &&
// 				Number(item.sellPrice) <= Number(priceRange.max);

// 			if (!inPriceRange) return false;

// 			// ✅ Attribute filters (SIZE, COLOR, etc.)
// 			return Object.entries(selectedFilters).every(([key, values]) => {
// 				if (!values.length) return true;

// 				if (key === 'SIZE') {
// 					// check if any selected size is in item's size array
// 					return values.some((val: string) => item.size.includes(val));
// 				}

// 				if (key === 'COLOR') {
// 					// check if any selected color is in item's color array
// 					return values.some((val: string) => item.color.includes(val));
// 				}

// 				return true;
// 			});
// 		});

// 		setProducts(filtered);
// 		setTotalProducts(filtered.length);
// 	}, [selectedFilters, priceRange, allProductsData, filters]);

// 	// ✅ Always render filtered list if priceRange or filters applied
// 	const isFilterApplied =
// 		Object.keys(selectedFilters).length > 0 ||
// 		priceRange.min !== '349' ||
// 		priceRange.max !== '5549';

// 	const displayProducts = isFilterApplied ? products : allProductsData;

// 	return (
// 		<div className='grid grid-cols-1 lg:grid-cols-[260px_minmax(375px,_1fr)] gap-x-4 mt-8'>
// 			<div className='w-full h-full hidden lg:block'>
// 				{/* <ShopPageSidebar
// 					priceRange={priceRange}
// 					setPriceRange={setPriceRange}
// 					isLoading={isLoading}
// 					setIsLoading={setIsLoading}
// 					selectedFilters={selectedFilters}
// 					setSelectedFilters={setSelectedFilters}
// 					products={products}
// 					setProducts={setProducts}
// 					totalProducts={totalProducts}
// 					setTotalProducts={setTotalProducts}
// 					filters={filters}
// 				/> */}
// 				<ShopPageSidebar
// 					priceRange={priceRange}
// 					setPriceRange={setPriceRange}
// 					isLoading={isLoading}
// 					setIsLoading={setIsLoading}
// 					selectedFilters={selectedFilters}
// 					setSelectedFilters={setSelectedFilters}
// 					products={products}
// 					setProducts={setProducts}
// 					totalProducts={totalProducts}
// 					setTotalProducts={setTotalProducts}
// 					filters={filters}
// 				/>
// 			</div>

// 			{/* mobile version shop page sidebar */}
// 			<FilterMobile
// 				priceRange={priceRange}
// 				setPriceRange={setPriceRange}
// 				selectedFilters={selectedFilters}
// 				setSelectedFilters={setSelectedFilters}
// 				products={products}
// 				setProducts={setProducts}
// 				totalProducts={totalProducts}
// 				setTotalProducts={setTotalProducts}
// 			/>

// 			<div>
// 				{/* Toolbar */}
// 				<Flex className='pt-2 pb-12 justify-between'>
// 					<Flex className='gap-2 items-end sm:items-center text-[#00000077]'>
// 						<Flex className='gap-2 items-center'>
// 							<p>Show : </p>
// 							<select className='border border-[#00000044] rounded-sm outline-none'>
// 								<option hidden value=''>
// 									all
// 								</option>
// 								<option value='25'>25</option>
// 								<option value='50'>50</option>
// 								<option value='100'>100</option>
// 							</select>
// 						</Flex>
// 						<Flex className='gap-2'>
// 							<RiLayoutGrid2Fill
// 								onClick={() => setViewMode('grid')}
// 								className={`p-[2px] border rounded-sm text-[28px] cursor-pointer ${
// 									viewMode === 'grid'
// 										? 'border-black text-black'
// 										: 'border-[#00000077] text-[#00000099]'
// 								}`}
// 							/>
// 							<FaThList
// 								onClick={() => setViewMode('list')}
// 								className={`p-[2px] border rounded-sm text-[28px] cursor-pointer ${
// 									viewMode === 'list'
// 										? 'border-black text-black'
// 										: 'border-[#00000077] text-[#00000099]'
// 								}`}
// 							/>
// 						</Flex>
// 					</Flex>
// 				</Flex>

// 				{/* Product list */}
// 				<div className='product-card mb-section'>
// 					<div
// 						className={
// 							viewMode === 'grid'
// 								? 'grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-10'
// 								: 'flex flex-col gap-6'
// 						}
// 					>
// 						{displayProducts.length > 0 ? (
// 							displayProducts.map((item: any) => (
// 								<ShopProductCard
// 									name={item.name}
// 									images={item.images}
// 									discount={item?.discount}
// 									ratingAverage={item.ratingAverage ?? 0} // ✅ pass correct field
// 									ratingCount={item.ratingCount ?? 0} // ✅ pass correct field
// 									regularPrice={item.regularPrice}
// 									sellPrice={item.sellPrice}
// 									categoryId={item.categoryId}
// 									size={item.size}
// 									color={item.color}
// 									key={item.id}
// 									id={item.id}
// 									// rating={item.rating}

// 									gridColDesign={
// 										viewMode === 'grid'
// 											? 'flex-col sm:w-fit'
// 											: 'flex-col sm:flex-row gap-4 lg:gap-10 w-full'
// 									}
// 									gridColExtraDesign={
// 										viewMode === 'grid'
// 											? 'justify-center text-center'
// 											: 'text-center sm:text-start justify-center sm:justify-start'
// 									}
// 									gridColBtnDesign={viewMode !== 'grid' && 'sm:w-fit'}
// 								/>
// 							))
// 						) : (
// 							<p className='text-gray-500 text-center col-span-full'>
// 								No products found.
// 							</p>
// 						)}
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// };

// export default ShopComponent;
