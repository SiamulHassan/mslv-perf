'use client';

import { DashboardTable, PageLayout, StatCard } from '@/components';
import {
	DollarSign,
	ClipboardList,
	XCircle,
	ShoppingBag,
	CalendarCheck2,
	Columns3Cog,
	CalendarDays,
} from 'lucide-react';
import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';
import { useGetAllQuery } from '../store/services/commonApi';

type Stat = {
	title: string;
	value?: number | string;
	topRight?: string;
	topRightColor?: string;
	icon: React.ReactNode;
	iconBg?: string;
	isButton?: boolean;
};

export default function DashboardPage() {
	const { data, isLoading } = useGetAllQuery({
		path: 'order-analytics/dashboard',
	});

	const orders = data?.data?.orders;
	const revenue = data?.data?.revenue;

	// fallback to 0 if API data is missing
	const stats: Stat[] = [
		{
			title: 'Total Revenue',
			value: `৳${revenue?.total ?? 0}`,
			topRight: '+16.13%', 
			topRightColor : "#4dc9f0",
			icon: <DollarSign className='text-[#4dc9f0]' />,
			iconBg: 'bg-[#e7f7fd]',
		},
		{
			title: 'Total Orders',
			value: orders?.total ?? 0,
			topRight: '-16.13%',
			icon: <ShoppingBag className='text-[#69c4ea]' />,
			iconBg: 'bg-[#d4eef9]',
		},
		{
			title: 'Pending Orders',
			value: orders?.pending ?? 0,
			topRight: '-16.13%',
			icon: <ClipboardList className='text-[#f9ae58]' />,
			iconBg: 'bg-[#fde9d2]',
		},
		{
			title: 'Processing Order',
			value: orders?.shipped ?? 0, // mapped "shipped" as processing
			topRight: '+16.13%',
			icon: <Columns3Cog className='text-[#7c4ca1]' />,
			iconBg: 'bg-[#e0d5e9]',
		},
		{
			title: 'Ready For Order',
			value: orders?.delivered ?? 0,
			topRight: '-16.13%',
			icon: <CalendarCheck2 className='text-[#3ab54b]' />,
			iconBg: 'bg-[#d7f0db]',
		},
		{
			title: 'Cancelled Order',
			value: orders?.canceled ?? 0,
			topRight: '-16.13%',
			icon: <XCircle className='text-[#ec1821]' />,
			iconBg: 'bg-[#fbd2d3]',
		},
	];

	return (
		<AdminGuard>
			<PageLayout>
				<PermissionGurd permission={['dashboard']}>
					<div className='min-h-screen space-y-4'>
						{/* Stats Section */}
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full mx-auto'>
							{stats.map((stat, i) => (
								<StatCard
									key={i}
									title={stat?.title}
									value={isLoading ? '...' : stat?.value}
									topRight={stat?.topRight}
									icon={stat?.icon}
									iconBg={stat?.iconBg ?? ''}
									isButton={stat?.isButton}
								/>
							))}
						</div>

						{/* Chart + Dashboard Table Section */}
						<div className='grid grid-cols-1 lg:grid-cols-2 gap-4 w-full mx-auto'>
							{/* Chart Placeholder */}
							<div className='bg-box rounded-2xl shadow p-6'>
								<div className='flex justify-between items-center mb-4'>
									<h2 className='text-lg font-semibold text-primaryTextColor'>
										Sales Summary
									</h2>
									<span className='text-sm font-medium text-cyan-600 border-2 border-cyan-600 px-3 py-1 '>
										Total: {revenue?.total ?? 0}K
									</span>
								</div>
								<div className='flex items-center justify-center h-56 text-gray-400'>
									Chart Section (Coming Soon)
								</div>
							</div>

							{/* Chart Placeholder */}
							<div className='bg-box rounded-2xl shadow p-6'>
								<div className='flex justify-between items-center mb-4'>
									<div>
										<h2 className='text-lg font-semibold text-primaryTextColor'>
											Customers
										</h2>
										<p className='text-sm font-medium text-gray-500'>Customers that buy from us</p>
									</div>
									<span className='text-sm font-medium text-gray-500'>
										<select name="months" id="months" className='border-2 border-cyan-600 text-cyan-600 p-1 rounded-full'>
											<option value="" hidden className='flex'>
												<span>
													<CalendarDays color="#0092b8" />
												</span>
												month
											</option>
											<option value=".....">.....</option>
											<option value=".....">.....</option>
											<option value=".....">.....</option>
										</select>
									</span>
								</div>
								<div className='flex items-center justify-center h-56 text-gray-400'>
									Chart Section (Coming Soon)
								</div>
							</div>
						</div>

						{/* Dashboard Table */}
						<DashboardTable />
					</div>
				</PermissionGurd>
			</PageLayout>
		</AdminGuard>
	);
}
