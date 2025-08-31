'use client';
import React from 'react';
import { ColorSidebar } from '../color-sidebar';
import { brandsData, colorsData, sizesData } from '@/app/api/fakeApi/menuData';

const ShopPageSidebar = () => {
	return (
		<ColorSidebar>
			<ColorSidebar.PriceRangeDisplay />
			<ColorSidebar.SizeFilter />
			<ColorSidebar.ColorFilter />
		</ColorSidebar>
	);
};

export default ShopPageSidebar;
