'use client';
import Link from 'next/link';
import React, { useState } from 'react';
import { PrimaryText, SecondaryText } from '../../Fonts';
import slugify from 'slugify';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useNavContext } from '../Sidebar';
import { MainCategory, SubCategories } from './index';
type MenuItemProps = {
	data: any[];
	isMobile?: boolean | null;
	pagetype: string;
};

const MenuItems = ({ data, isMobile, pagetype }: MenuItemProps) => {
	// style based on if sidebar menu is in mobile (isMobile)

	const { isOpen, hoverable, setIsOpen } = useNavContext();

	// Separate parent & subcategories
	const parents = data?.filter((cat: any) => !cat.parentCategory);
	const subcategories = data?.filter((cat: any) => cat.parentCategory);
	// Track which parent is expanded
	const [expanded, setExpanded] = useState<string | null>(null);

	const toggleExpand = (id: string) => {
		setExpanded(prev => (prev === id ? null : id));
	};

	// Get subcategories for the expanded parent
	const getSubcategoriesForParent = (parentId: string) => {
		return subcategories?.filter(
			(sub: any) => sub.parentCategory?._id === parentId
		);
	};

	// styles isMobile

	return (
		<div className='relative w-full'>
			<div
				className={`w-full transition-all duration-300 overflow-hidden
        ${
					hoverable === true
						? 'absolute top-[44px] left-0 w-full z-[20] bg-white' // Always absolute for hoverable
						: 'relative z-[1]'
				} 
        ${
					isOpen
						? 'opacity-100 visible pointer-events-auto translate-y-0 max-h-[1000px]'
						: 'opacity-0 invisible pointer-events-none translate-y-[-10px] max-h-0'
				}`}
			>
				<div className='flex w-full'>
					{/* Main Categories */}
					<div className='flex-shrink-0 w-full'>
						<MainCategory
							isMobile={isMobile}
							parents={parents}
							subcategories={subcategories}
							expanded={expanded}
							toggleExpand={toggleExpand}
							pagetype={pagetype}
						/>
					</div>
				</div>
			</div>
			{/* Subcategories Panel */}
			{expanded &&
				(() => {
					const activeParent = parents?.find((p: any) => p._id === expanded);
					const childSubs = getSubcategoriesForParent(expanded);

					return childSubs && childSubs.length > 0 ? (
						<div className='absolute top-0 -right-[241px] z-[99] flex-grow w-[242px]'>
							<div className='bg-white shadow-sm'>
								{/* Subcategory Header */}
								{/* <div className='bg-gray-50 px-4 py-2 border-b border-subHeader'>
									<p className='font-medium text-primaryColor text-sm'>
										{activeParent?.name} Categories
									</p>
								</div> */}

								{/* childSubs Subcategories List */}
								<SubCategories
									childSubs={childSubs}
									activeParent={activeParent}
									pagetype={pagetype}
									isMobile={isMobile}
								/>
							</div>
						</div>
					) : null;
				})()}
		</div>
	);
};
export default MenuItems;
