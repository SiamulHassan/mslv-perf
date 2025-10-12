'use client';

import { InventoryTable, PageLayout, StatCard } from '@/components';
import {
	Package,
	Layers,
	CalendarClock,
	PackageX,
	LayoutDashboard,
} from 'lucide-react';
import Link from 'next/link';
import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';


export default function InventoryManagementPage() {
	const stat = [
		{
			title: 'Total Product',
			value: 3000,
			sub: 'View all product',
			topRight: '+10.3%',
			icon: <Package className='text-[#25aae3] text-xl' />,
			iconBg: 'bg-[#ecf1fb]',
		},
		{
			title: 'Total Stock Product',
			value: 1000,
			sub: 'View all stock product',
			topRight: '+18.3%',
			icon: <Layers className='text-[#f8b66e] text-xl' />,
			iconBg: 'bg-[#feebd6]',
		},
		{
			title: 'Low Stock Product',
			value: 2500,
			sub: 'View all low stock product',
			topRight: '+18.3%',
			icon: <CalendarClock className='text-[#6bc3ba] text-xl' />,
			iconBg: 'bg-[#e0efec]',
		},
		{
			title: 'Raw Metarials',
			value: 500,
			sub: 'View all out of stock product',
			topRight: '+10.3%',
			icon: <PackageX className='text-[#7ac075] text-xl' />,
			iconBg: 'bg-[#e3f0de]',
		},,
		{
			title: 'Out of Stock Product',
			value: 500,
			sub: 'View all out of stock product',
			topRight: '+10.3%',
			icon: <PackageX className='text-[#7ac075] text-xl' />,
			iconBg: 'bg-[#e3f0de]',
		},
		{
			title: 'All Catagory',
			sub: 'View all catagory',
			topRight: '+18.3%',
			icon: <LayoutDashboard className='text-[#ea4543] text-xl' />,
			iconBg: 'bg-[#fbdcd1]' // 👈 link added
		},
	];

	const inventory = [
		{ id: '#1100', category: 'Return', qty: 100, stock: 80, sales: 20 },
		{ id: '#1200', category: 'Cancel', qty: 100, stock: 80, sales: 20 },
		{ id: '#100', category: 'Mens', qty: 100, stock: 80, sales: 20 },
		{ id: '#200', category: 'Womens', qty: 100, stock: 80, sales: 20 },
		{ id: '#300', category: 'Kids', qty: 100, stock: 80, sales: 20 },
		{ id: '#400', category: 'Family', qty: 100, stock: 80, sales: 20 },
		{ id: '#500', category: 'Eid', qty: 100, stock: 80, sales: 20 },
		{ id: '#600', category: 'Festivals', qty: 100, stock: 80, sales: 20 },
		{ id: '#700', category: 'Sports', qty: 100, stock: 80, sales: 20 },
		{ id: '#800', category: 'Lingerie', qty: 100, stock: 80, sales: 20 },
		{ id: '#900', category: 'Wedding', qty: 100, stock: 80, sales: 20 },
		{ id: '#1000', category: 'Home Textile', qty: 100, stock: 80, sales: 20 },
	];

	return (
		<AdminGuard>
			<PageLayout>
				<PermissionGurd permission={['inventory_management']}>
					<div className='min-h-screen space-y-4'>
						{/* Stats Section */}
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full  mx-auto'>
							{stat.map((stat, i) =>
							(
								<Link key={i} href={'#'} className='block'>
									<StatCard
										title={stat?.title}
										value={stat?.value}
										sub={stat?.sub}
										topRight={stat?.topRight}
										icon={stat?.icon}
										iconBg={stat?.iconBg ?? ''}
									/>
								</Link>
							)
							)}
						</div>

						{/* Inventory Table Section */}
						<InventoryTable
							// isLoading={isLoading}
							items={inventory} />
					</div>
				</PermissionGurd>
			</PageLayout>
		</AdminGuard>
	);
}
