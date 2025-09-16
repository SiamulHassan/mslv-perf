'use client';
import React from 'react';
import { ColorSidebar } from '../color-sidebar';

const ShopPageSidebar = ({
	selectedFilters,
	setSelectedFilters,
	priceRange,
	setPriceRange,
	isLoading,
	setIsLoading,
	products,
	setProducts,
	totalProducts,
	setTotalProducts,
	viewMode,
	setViewMode,
}: any) => {
	return (
		<ColorSidebar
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
		>
			<ColorSidebar.PriceRangeDisplay />
			<ColorSidebar.SizeFilter />
			<ColorSidebar.ColorFilter />
		</ColorSidebar>
	);
};

export default ShopPageSidebar;
