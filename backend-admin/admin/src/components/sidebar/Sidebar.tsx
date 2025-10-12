'use client';

import { usePermissions } from '@/hooks/usePermissions';
import { Shield } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type SidebarProps = {
	menuItems: any[];
	onItemClick?: () => void;
};

export default function Sidebar({ menuItems, onItemClick }: SidebarProps) {
	const pathname = usePathname();
	const { getAccessibleMenuItems, isSuperAdmin, userRole } = usePermissions();
	const handleItemClick = () => {
		if (onItemClick) {
			onItemClick();
		}
	};
	// Filter menu items based on user permissions
	const accessibleMenuItems = getAccessibleMenuItems(menuItems);
	return (
		<aside className='bg-navBG sticky top-20 flex flex-col h-[calc(100vh-5rem)]'>
			{/* Scrollable menu area (fills below navbar) */}
			<nav className='flex-1 overflow-y-auto border-r-2 border-navBorders'>
				{accessibleMenuItems.length > 0 ? (
					menuItems.map(({ id, title, path, icon: Icon }, index) => {
						const isActive =
							pathname === path || pathname.startsWith(path + '/');

						return (
							<div
								key={id}
								className={`w-full border-navBorders border-b-2`}
							>
								<Link
									href={path}
									onClick={handleItemClick}
									className={`hover:bg-[#f3f3f3] flex items-center gap-3 px-6 py-4 text-xs  2xl:text-base ${
										isActive
											? 'bg-[#f3f3f3] ml-2 text-navItemsEvents font-medium border-l-6 border-navItemsEvents'
											: 'text-navItems border-l-4 border-transparent hover:text-navItemsEvents'
									}`}
								>
									{Icon && <Icon />}
									<span className='truncate'>{title}</span>
								</Link>
							</div>
						);
					})
				) : (
					<div className='flex flex-col items-center justify-center p-6 text-center text-gray-500'>
						<Shield size={24} className='mb-2 opacity-50' />
						<p className='text-sm'>No accessible pages</p>
						<p className='text-xs mt-1'>Contact your administrator</p>
					</div>
				)}
			</nav>
		</aside>
	);
}
