'use client';

import { FiMenu, FiBell, FiUser } from 'react-icons/fi';
import { Menu, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

type NavbarProps = {
	onToggleSidebar: () => void;
};

export default function Navbar({ onToggleSidebar }: NavbarProps) {
	return (
		<div className='flex w-full h-20 items-center justify-between px-4 md:px-6'>
			{/* Left side */}
			<div className='flex items-center gap-3 md:gap-4 flex-1'>
				{/* Sidebar toggle button (visible on <lg screens) */}
				<button
					onClick={onToggleSidebar}
					className='lg:hidden  text-navItems hover:text-navItemsEvents focus:outline-none'
				>
					<FiMenu size={24}/>
				</button>

				{/* Search input */}
				<div className='flex items-center gap-10 max-w-xs sm:max-w-sm md:max-w-md lg:w-[400px]'>
					<Menu size={40} color='#00000077'/>
					<input
						type='search'
						placeholder='Search'
						className='w-full border-2 border-[#00000077] rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm font-medium focus:border-none focus:outline-none focus:ring-2 focus:ring-navItemsEvents'
					/>
				</div>
			</div>

			{/* Right side icons */}
			<div className='flex items-center gap-4 sm:gap-6 text-primaryTextColor ml-3'>
				<button className='relative hover:text-teal-600 cursor-pointer'>
					<ShoppingBag size={26} />
					<span className='absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-bold text-white bg-navItems rounded-full'>
						2
					</span>
				</button>
				<button className='relative hover:text-teal-600 cursor-pointer'>
					<FiBell size={26} />
					<span className='absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-bold text-white bg-navItems rounded-full'>
						1
					</span>
				</button>
				<Link href={'/sign-in'}>
					<button className='hover:text-teal-600 cursor-pointer border-2 border-primtext-primaryTextColor rounded-full p-1'>
						<FiUser size={20} />
					</button>
				</Link>
			</div>
		</div>
	);
}
