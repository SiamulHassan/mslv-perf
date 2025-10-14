'use client';

import { useState } from 'react';
import {
	TrendingUp,
	ShoppingCart,
	Package,
	ChartSpline,
	CalendarCheck2,
	BadgeDollarSign,
} from 'lucide-react';
import { PageLayout, Products, ReportsTable, StatCard } from '@/components';
import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';

type Stat = {
	title: string;
	value?: number;
	sub: string;
	topRight?: string;
	icon: React.ReactNode;
	iconBg?: string;
	isButton?: boolean;
};

export default function ReportsInvoicePage() {
	const [products] = useState<Products[]>(
		Array(10).fill({
			id: '#1002',
			category: 'Mens',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		})
	);

	const stats: Stat[] = [
		{
			title: 'Todays Order',
			value: 800,
			sub: 'View all sales',
			topRight: '-10.3%',
			icon: <ShoppingCart className='text-[#2bade4] text-xl' />,
			iconBg: 'bg-[#f1f3fc]',
		},
		{
			title: 'Todays Sale',
			value: 1000,
			sub: 'View all revenue',
			topRight: '-18.3%',
			icon: <TrendingUp className='text-[#f8b56a] text-xl' />,
			iconBg: 'bg-[#feebd6]',
		},
		{
			title: 'Todays Profit',
			value: 2500,
			sub: 'View all profit',
			topRight: '-15.1%',
			icon: <ChartSpline className='text-[#4eb8ad] text-xl' />,
			iconBg: 'bg-[#e0efec]',
		},
		{
			title: 'Sales',
			value: 500,
			sub: 'View all stock',
			topRight: '-18.5%',
			icon: <Package className='text-[#46ae4d] text-xl' />,
			iconBg: 'bg-[#e3f0de]',
		},
		{
			title: 'Revenues',
			value: 700,
			sub: 'View all low stock',
			topRight: '-18.3%',
			icon: <CalendarCheck2 className='text-[#e62027] text-xl' />,
			iconBg: 'bg-[#fbdcd1]',
		},
		{
			title: 'Profit',
			value: 1500,
			sub: 'View all cost',
			topRight: '-19.5%',
			icon: <BadgeDollarSign className='text-[#a3d2a9] text-xl' />,
			iconBg: 'bg-[#eaf4ea]',
		},
		{
			title: 'Stock',
			value: 1500,
			sub: 'View all cost',
			topRight: '-19.5%',
			icon: <BadgeDollarSign className='text-[#a3d2a9] text-xl' />,
			iconBg: 'bg-[#eaf4ea]',
		},
		{
			title: 'Low Cost',
			value: 1500,
			sub: 'View all cost',
			topRight: '-19.5%',
			icon: <BadgeDollarSign className='text-[#a3d2a9] text-xl' />,
			iconBg: 'bg-[#eaf4ea]',
		},
		{
			title: 'Cost',
			value: 1500,
			sub: 'View all cost',
			topRight: '-19.5%',
			icon: <BadgeDollarSign className='text-[#a3d2a9] text-xl' />,
			iconBg: 'bg-[#eaf4ea]',
		},
		{
			title: 'Product Performance',
			value: 1500,
			sub: 'View all cost',
			topRight: '-19.5%',
			icon: <BadgeDollarSign className='text-[#a3d2a9] text-xl' />,
			iconBg: 'bg-[#eaf4ea]',
		},
		{
			title: 'Order Status',
			value: 1500,
			sub: 'View all cost',
			topRight: '-19.5%',
			icon: <BadgeDollarSign className='text-[#a3d2a9] text-xl' />,
			iconBg: 'bg-[#eaf4ea]',
		},
		{
			title: 'Discount Sales',
			value: 1500,
			sub: 'View all cost',
			topRight: '-19.5%',
			icon: <BadgeDollarSign className='text-[#a3d2a9] text-xl' />,
			iconBg: 'bg-[#eaf4ea]',
		}
	];

	return (
		<AdminGuard>
			<PageLayout>
				<PermissionGurd permission={['reports']}>
					<div className='min-h-screen space-y-4'>
						{/* Stats Section */}
						<div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-4 w-full mx-auto'>
							{stats.map((stat, i) => (
								<StatCard
									key={i}
									title={stat?.title}
									value={stat?.value}
									sub={stat?.sub}
									topRight={stat?.topRight}
									icon={stat?.icon}
									iconBg={stat?.iconBg ?? ''}
									isButton={stat?.isButton}
								/>
							))}
						</div>

						{/* Reports Table Section */}
						<ReportsTable 
						// isLoading={isLoading}
						products={products} />
					</div>
				</PermissionGurd>
			</PageLayout>
		</AdminGuard>
	);
}
