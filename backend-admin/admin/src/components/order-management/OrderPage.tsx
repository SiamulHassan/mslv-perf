'use client';

import { useState } from 'react';
import {
	Truck,
	ShoppingBag,
	XCircle,
	ClipboardClock,
	CalendarClock,
	Undo2,
	ShoppingCart,
} from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import { StatCard } from '@/components';
import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';
import { useGetAllQuery } from '@/app/store/services/commonApi';
import OrdersTable from '../reusableComponents/OrdersTable';
import Skeleton from 'react-loading-skeleton';

type Stat = {
	title: string;
	value?: number;
	sub: string;
	topRight?: string;
	icon: React.ReactNode;
	iconBg?: string;
	isButton?: boolean;
};

export default function OrderPage() {
	const [filter, setFilter] = useState('');
	const { data } = useGetAllQuery({
		path: 'order-analytics/dashboard',
	});

	const orders = data?.data?.orders;
	// const revenue = data?.data?.revenue;
	// console.log('order stats1::', orders);
	// console.log('rev stats1::', revenue);
	const stats = [
		{
			title: 'Total Pending',
			value: `৳${orders?.pending ?? 0}`,
			sub: 'View all pending orders',
			icon: <ShoppingBag className='text-[#2bade4] text-xl' />,
			iconBg: 'bg-[#f1f3fc]',
			isButton: true,
		},
		{
			title: 'Total Shipped',
			value: `৳${orders?.shipped ?? 0}`,
			sub: 'View all pending orders',
			topRight: '+10.3%',
			icon: <CalendarClock className='text-[#4b87c7] text-xl' />,
			iconBg: 'bg-[#e5effa]',
		},
		{
			title: 'Total Delivery',
			value: `৳${orders?.delivered ?? 0}`,
			sub: 'View all Shipped',
			topRight: '+5.4%',
			icon: <Truck className='text-[#f6aa51] text-xl' />,
			iconBg: 'bg-[#fef0de]',
		},
		{
			title: 'Total Canceled',
			value: `৳${orders?.canceled ?? 0}`,
			sub: 'View all Delivered',
			topRight: '-2.1%',
			icon: <ClipboardClock className='text-[#e93c89] text-xl' />,
			iconBg: 'bg-[#fadeec]',
		},
		{
			title: 'Total Returned',
			value: `৳${orders?.returned ?? 0}`,
			sub: 'View all canceled',
			topRight: '+3.0%',
			icon: <XCircle className='text-[#5cb762] text-xl' />,
			iconBg: 'bg-[#e3f0de]',
		},
		{
			title: '',
			// value: `৳${orders?.returned ?? 0}`,
			sub: 'View all returned',
			topRight: '+1.2%',
			icon: <ShoppingCart className='text-[#e6252b] text-xl' />,
			iconBg: 'bg-[#fbdcd1]',
		},
	];

	const extraCart = [
		{
			id: 1,
			name: "Return Entry",
			icon: <Undo2 className='text-[#f6a767]' />,
			bgColor: "bg-[#f8f3ec]",
			borderColor: "border-[#f6a767]"
		},
		{
			id: 2,
			name: "Cancel Entry",
			icon: <ShoppingCart className='text-[#e62529]' />,
			bgColor: "bg-[#fce1d9]",
			borderColor: "border-[#e62529]"
		},
		{
			id: 3,
			name: "Whislist",
			icon: <ShoppingCart className='text-[#e8e259]' />,
			bgColor: "bg-[#f8f8d9]",
			borderColor: "border-[#e8e259]"
		},
		{
			id: 4,
			name: "Print Inovice",
			icon: <ShoppingCart className='text-[#64b74a]' />,
			bgColor: "bg-[#e4f0da]",
			borderColor: "border-[#64b74a]"
		},
	]

	// getOrders
	const { data: ordersData } = useGetAllQuery({
		path: 'orders',
		limit: 10,
		page: 1,
		filters: { filterByDate: filter },
	});

	const orderData = ordersData?.orders?.doc ?? []
	return (
		<AdminGuard>
			<PageLayout>
				<PermissionGurd permission={['order_management']}>
					<div className='min-h-screen space-y-4 '>
						{/* Stats Section */}
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full mx-auto'>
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
									onClick={() => stat?.isButton}
								/>
							))}
						</div>

						{/* extra cart */}
						<div className='flex itemc-center justify-between my-10'>
							{
								extraCart?.map((cart: any) => (
									<ul
										className='px-6 py-4 rounded-xl shadow-xl bg-[#fff] flex items-center justify-between gap-4 w-[300px]'
										key={cart.id}>
										<li className={`${cart.bgColor} ${cart.borderColor} border-2 rounded-full px-6 py-2`}>
											{cart?.name}
										</li>
										<li className={`${cart.bgColor} px-3 py-2 rounded-md`}>
											{cart?.icon}
										</li>
									</ul>
								))
							}
						</div>

						{/* Orders Table Section */}
						{
							orderData ?
								<OrdersTable
									orders={orderData}
									setFilter={setFilter}
									filter={filter}
								/>
								:
								<Skeleton />
						}
					</div>
				</PermissionGurd>
			</PageLayout>
		</AdminGuard>
	);
}
