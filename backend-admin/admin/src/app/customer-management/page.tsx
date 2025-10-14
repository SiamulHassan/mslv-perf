'use client';

import { CustomersTable, PageLayout, StatCard } from '@/components';
import { Trophy, Award, ThumbsUp } from 'lucide-react';
import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';

export default function CustomerManagementPage() {
	// ✅ Cards
	const cards = [
		{
			title: 'A+',
			value: 800,
			sub: 'View all A+ customer',
			topRight: '+18.3%',
			icon: <Trophy size={18} className='text-[#6dc1ea]' />,
			iconBg: 'bg-[#ecf1fb]',
		},
		{
			title: 'B',
			value: 1000,
			sub: 'View all B grade customer',
			topRight: '+18.3%',
			icon: <Award size={18} className='text-[#f8b66a]' />,
			iconBg: 'bg-[#feebd6]',
		},
		{
			title: 'C',
			value: 2500,
			sub: 'View all C grade customer',
			topRight: '+18.3%',
			icon: <ThumbsUp size={18} className='text-[#73cbc3]' />,
			iconBg: 'bg-[#e0efec]',
		},
		{
			title: 'Order History',
			value: 800,
			sub: 'View all C grade customer',
			topRight: '+18.3%',
			icon: <ThumbsUp size={18} className='text-[#73cbc3]' />,
			iconBg: 'bg-[#e0efec]',
		},
		{
			title: 'Feedback & Complaint',
			value: 2500,
			sub: 'View all C grade customer',
			topRight: '+18.3%',
			icon: <ThumbsUp size={18} className='text-[#3daa46]' />,
			iconBg: 'bg-[#e3f0de]',
		},
		{
			title: 'C',
			value: 2500,
			sub: 'Return & Refund History',
			topRight: '+18.3%',
			icon: <ThumbsUp size={18} className='text-[#ef726a]' />,
			iconBg: 'bg-[#fbdcd1]',
		},
	];

	return (
		<AdminGuard>
			<PageLayout>
				<PermissionGurd permission={['order_management']}>
					<div className='min-h-screen space-y-4'>
						{/* Cards Section */}
						<div className='w-full mx-auto'>
							<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
								{cards.map((card, i) => (
									<StatCard
										key={i}
										title={card?.title}
										value={card?.value}
										sub={card?.sub}
										topRight={card?.topRight}
										icon={card?.icon}
										iconBg={card?.iconBg}
									/>
								))}
							</div>
						</div>

						{/* Customers Table */}
						<CustomersTable />
					</div>
				</PermissionGurd>
			</PageLayout>
		</AdminGuard>
	);
}
