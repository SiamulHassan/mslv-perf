'use client';
import React, { useState } from 'react';
import { ColorSidebar } from '../color-sidebar';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PrimaryText } from '../reusables';

const FilterMobile = ({ showSortFilter, setShowSortFilter }: any) => {
	const [showFilter, setShowFilter] = useState(false);
	return (
		<div className='lg:hidden relative mb-8'>
			<div className='flex justify-between gap-2'>
				<div
					className='w-full border border-secondaryBorder py-2 px-4 rounded-sm flex justify-between items-center'
					onClick={(e: any) => {
						setShowFilter(!showFilter);
					}}
				>
					<PrimaryText>
						{showFilter ? 'Hide Filters' : 'Show Filters'}
					</PrimaryText>
					{showFilter ? (
						<ChevronUp size={14} strokeWidth={2} />
					) : (
						<ChevronDown size={14} strokeWidth={2} />
					)}
				</div>
				{/* <div
					className='md:hidden border border-secondaryBorder py-2 px-4 rounded-sm flex justify-center items-center'
					onClick={() => setShowSortFilter(!showSortFilter)}
				>
					<Settings className='w-[18px] h-[18px]' />
				</div> */}
			</div>
			<div className='absolute top-[42px] left-0 w-full bg-showFilterBg z-10 rounded-sm'>
				{showFilter && (
					<ColorSidebar isMobile={true}>
						<ColorSidebar.PriceRangeDisplay />
						<ColorSidebar.SizeFilter />
						<ColorSidebar.ColorFilter />
					</ColorSidebar>
				)}
			</div>
		</div>
	);
};

export default FilterMobile;
