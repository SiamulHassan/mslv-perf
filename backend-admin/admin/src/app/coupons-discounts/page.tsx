'use client';

import { useState } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import ProductCard from '@/components/reusableComponents/ProductCard';
import { TicketPercent, CalendarDays, Plus, Layers } from 'lucide-react';
import { CouponsTable, CreateCouponModal } from '@/components';
import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';
import { useGetAllQuery } from '../store/services/commonApi';
import Skeleton from 'react-loading-skeleton';

export default function CouponsDiscountPage() {

	const { data: allCoupons, isLoading } = useGetAllQuery({ path: 'coupons' });
	// console.log("allCoupons", allCoupons);

	// 🔹 modal state
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editData, setEditData] = useState('');
	// console.log("editData", editData);
	const cards = [
		{
			title: 'All Coupons',
			icon: <Layers size={18} className='text-[#55b9e8]' />,
			bgColor: 'bg-[#ecf1fb]',
			textColor: 'text-[#242529]',
			borderColor: 'border-[#dde9f8]',
		},
		{
			title: 'Create Coupon',
			icon: <TicketPercent size={18} className='text-[#9fcc7f]' />,
			bgColor: 'bg-[#e4f0da]',
			textColor: 'text-[#242529]',
			borderColor: 'border-[#d7e8c7]',
		},
		{
			title: 'Expired Coupons',
			icon: <CalendarDays size={18} className='text-[#f7be8e]' />,
			bgColor: 'bg-[#f8f3ec]',
			textColor: 'text-[#242529]',
			borderColor: 'border-[#f8d4b5]',
		},
		{
			title: 'Add Coupons',
			icon: <Plus size={18} className='text-[#ea4c48]' />,
			bgColor: 'bg-[#fce1d9]',
			textColor: 'text-[#242529]',
			borderColor: 'border-[#f6b2a3]',
		},
	];

	return (
		<AdminGuard>
			<PageLayout>
				{/*  */}
				<PermissionGurd permission={['product_management']}>
					<div className='space-y-4'>
						{/* Cards Section */}
						<div className='w-full mx-auto'>
							<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
								{cards.map((card, i) => (
									<div
										key={i}
										onClick={() => {
											if (card.title === 'Create Coupon') setIsModalOpen(true); // 👈 open modal
										}}
										className='cursor-pointer'
									>
										<ProductCard
											title={card?.title}
											icon={card?.icon}
											bgColor={card?.bgColor}
											textColor={card?.textColor}
											borderColor={card?.borderColor}
										/>
									</div>
								))}
							</div>
						</div>

						{/* Coupons Table Section */}
						{
							isLoading ? (
								<Skeleton />
							) : (
								<CouponsTable
									coupons={allCoupons}
									setEditData={(data: any) => {
										setEditData(data);
										setIsModalOpen(true);
									}} />
							)
						}

						{/* Modal Section */}
						{isModalOpen && (
							<CreateCouponModal
								onClose={() => {
									setIsModalOpen(false);
									setEditData(null); // 👈 reset editData when closing
								}}
								editData={editData}
							/>
						)}

					</div>
				</PermissionGurd>
			</PageLayout>
		</AdminGuard>
	);
}
