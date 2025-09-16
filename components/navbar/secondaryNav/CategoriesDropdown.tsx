'use client';
import { categoriesData } from '@/app/api/fakeApi/menuData';
import { PrimaryText, SecondaryText, Sidebar } from '@/components/reusables';
import { MenuItems } from '@/components/reusables/Sidebar/MenuItems';
import { ChevronDown, Menu } from 'lucide-react';
import { useState } from 'react';

// 1b6060
type CategoryDropdownProps = {
	scrolled?: boolean;
	catData?: any[];
};
const CategoriesDropdown = ({ scrolled, catData }: CategoryDropdownProps) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div
			className='relative h-full w-[200px] xl:w-[260px]'
			onMouseLeave={() => setIsOpen(!isOpen)}
		>
			<button
				onMouseEnter={() => setIsOpen(!isOpen)}
				className={`w-full flex justify-between items-center gap-2 cursor-pointer  ${
					scrolled ? 'bg-[#1b6060]' : 'bg-categoryBtn'
				} text-white px-4 py-[14px] transition-colors duration-200`}
			>
				<div className='flex gap-2 items-center'>
					<Menu size={16} />
					<PrimaryText className='uppercase text-white font-semibold lg:text-sm xl:text-base'>
						ALL CATEGORIES
					</PrimaryText>
				</div>
				<ChevronDown
					size={14}
					className={`transition-transform duration-200 ${
						isOpen ? 'rotate-180' : ''
					}`}
				/>
			</button>

			{/* Dropdown Menu */}
			{isOpen && (
				<div className='absolute top-full left-0 w-64 bg-white border border-gray-200 shadow-lg rounded-sm z-50'>
					<Sidebar>
						<MenuItems data={catData ?? []} pagetype='category' />
					</Sidebar>
				</div>
			)}
		</div>
	);
};

export default CategoriesDropdown;
