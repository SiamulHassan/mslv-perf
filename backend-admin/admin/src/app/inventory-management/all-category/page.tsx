'use client';

import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';
import { InventoryCategoryTable, PageLayout, StatCard } from '@/components';
import {
	Shirt,
	Users,
	Baby,
	Home,
	Gift,
	PartyPopper,
	Dumbbell,
	Heart,
	Gem,
	Sofa,
	ChartNoAxesCombined, // <--- added one common icon
} from 'lucide-react';

type Stat = {
	title: string;
	value?: number;
	sub: string;
	icon: React.ReactNode;
	iconBg: string;
};

type InventoryCategory = {
	id: string;
	category: string;
	subCategory: string;
	qty: number;
	price: string;
	date: string;
};

export default function AllCategoryPage() {
	const stats: Stat[] = [
		{
			title: 'Mens',
			value: 3000,
			sub: 'View all mens items',
			icon: <Shirt className='text-[#25aae3]' />,
			iconBg: 'bg-[#ecf1fb]',
		},
		{
			title: 'Womens',
			value: 2500,
			sub: 'View all womens items',
			icon: <Users className='text-[#f8b66e]' />,
			iconBg: 'bg-[#feebd6]',
		},
		{
			title: 'Kids',
			value: 700,
			sub: 'View all kids items',
			icon: <Baby className='text-[#6bc3ba]' />,
			iconBg: 'bg-[#e0efec]',
		},
		{
			title: 'Family',
			value: 1200,
			sub: 'View all family items',
			icon: <Home className='text-[#ea4543]' />,
			iconBg: 'bg-[#fbdcd1]',
		},
		{
			title: 'Eid',
			value: 2500,
			sub: 'View all eid items',
			icon: <Gift className='text-[#7ac075]' />,
			iconBg: 'bg-[#e3f0de]',
		},
		{
			title: 'Festivals',
			value: 500,
			sub: 'View all festivals items',
			icon: <PartyPopper className='text-[#a855f7]' />,
			iconBg: 'bg-[#f3e8ff]',
		},
		{
			title: 'Sports',
			value: 2000,
			sub: 'View all sports items',
			icon: <Dumbbell className='text-[#f43f5e]' />,
			iconBg: 'bg-[#ffe4e6]',
		},
		{
			title: 'Lingerie',
			value: 800,
			sub: 'View all lingerie items',
			icon: <Heart className='text-[#ec4899]' />,
			iconBg: 'bg-[#fce7f3]',
		},
		{
			title: 'Wedding',
			value: 1000,
			sub: 'View all wedding items',
			icon: <Gem className='text-[#f59e0b]' />,
			iconBg: 'bg-[#fef3c7]',
		},
		{
			title: 'Home Textile',
			value: 1200,
			sub: 'View all home textile items',
			icon: <Sofa className='text-[#0ea5e9]' />,
			iconBg: 'bg-[#dbeafe]',
		},
		{
			title: 'Others',
			value: 500,
			sub: 'View all other items',
			icon: <ChartNoAxesCombined className='text-[#f43f5e]' />,
			iconBg: 'bg-[#ffe4e6]',
		}
	];

	const inventory: InventoryCategory[] = [
		{
			id: '#1002',
			category: 'Mens',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1004',
			category: 'Womens',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1007',
			category: 'Kids',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1009',
			category: 'Family',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1011',
			category: 'Eid',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1013',
			category: 'Festivals',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1015',
			category: 'Sports',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1018',
			category: 'Lingerie',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1019',
			category: 'Wedding',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1020',
			category: 'Home Textile',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
	];

	return (
		<AdminGuard>
			<PageLayout>
				<PermissionGurd permission={['category']}>
					<div className='min-h-screen space-y-4'>
						<h2 className='text-xl font-semibold text-[#1d8d8d]  mx-auto '>
							All Category
						</h2>
						{/* Stats Section */}
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4  mx-auto'>
							{stats.map((stat, i) => (
								<StatCard
									key={i}
									title={stat?.title}
									value={stat?.value}
									sub={stat?.sub}
									icon={stat?.icon}
									iconBg={stat?.iconBg}
									// now same black icon for all cards
									topRight={
										<ChartNoAxesCombined className='w-5 h-5 text-black' />
									}
								/>
							))}
						</div>

						{/* Inventory Table Section */}
						<InventoryCategoryTable items={inventory} category={false} />
					</div>
				</PermissionGurd>
			</PageLayout>
		</AdminGuard>
	);
}
