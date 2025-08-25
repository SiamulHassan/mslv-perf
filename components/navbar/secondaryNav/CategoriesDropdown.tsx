'use client';
import { ChevronDown, Menu } from 'lucide-react';
import { useState } from 'react';

const CategoriesDropdown = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className='relative h-full'>
			<button
				onClick={() => setIsOpen(!isOpen)}
				className='flex items-center gap-2 bg-gray-700 hover:bg-gray-800 text-white px-4 py-[10px] transition-colors duration-200'
			>
				<Menu size={16} />
				<span className='font-medium text-sm'>ALL CATEGORIES</span>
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
							Electronics
						</a>
						<a
							href='#'
							className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
						>
							Clothing & Fashion
						</a>
						<a
							href='#'
							className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
						>
							Home & Garden
						</a>
						<a
							href='#'
							className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
						>
							Sports & Outdoors
						</a>
						<a
							href='#'
							className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
						>
							Books & Media
						</a>
						<a
							href='#'
							className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
						>
							Toys & Games
						</a>
					</div>
				</div>
			)}
		</div>
	);
};

export default CategoriesDropdown;
