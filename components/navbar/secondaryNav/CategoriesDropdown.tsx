'use client';
import { ChevronDown, Menu } from 'lucide-react';
import { useState } from 'react';

// 1b6060
type CategoryDropdownProps = {
	scrolled?: boolean;
};
const CategoriesDropdown = ({ scrolled }: CategoryDropdownProps) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className='relative h-full w-[260px]'>
			<button
				onClick={() => setIsOpen(!isOpen)}
				className={`w-full flex justify-between items-center gap-2 ${
					scrolled ? 'bg-[#1b6060]' : 'bg-categoryBtn'
				} text-white px-4 py-[14px] transition-colors duration-200`}
			>
				<div className='flex gap-2 items-center'>
					<Menu size={16} />
					<span className='font-bold text-base uppercase'>ALL CATEGORIES</span>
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
				<div className='absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 shadow-lg rounded-sm z-50'>
					<div className='py-2'>
						<a
							href='#'
							className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
						>
							T-shirt
						</a>
						<a
							href='#'
							className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
						>
							Sweashirts & Hoodies
						</a>
						<a
							href='#'
							className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
						>
							Polo Shirt
						</a>
						<a
							href='#'
							className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
						>
							Youth
						</a>
					</div>
				</div>
			)}
		</div>
	);
};

export default CategoriesDropdown;
