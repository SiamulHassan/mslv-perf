'use client';
import React from 'react';
import { ColorSidebar } from '../color-sidebar';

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
