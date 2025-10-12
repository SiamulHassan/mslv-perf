'use client';
import { X } from 'lucide-react';
import React, { useState } from 'react';

const OrderEditModal = ({ order, onClose, onSave }: any) => {
	const [selectedStatus, setSelectedStatus] = useState(order.status);
	const [isPaid, setIsPaid] = useState(false);
	const statusOptions = [
		{
			value: 'order-placed',
			label: 'Order Placed',
			// color: 'text-blue-600 bg-blue-50',
		},
		{
			value: 'pending',
			label: 'Pending',
			// color: 'text-orange-600 bg-orange-50',
		},
		{
			value: 'returned',
			label: 'Returned',
			// color: 'text-yellow-600 bg-yellow-50',
		},
		{
			value: 'shipped',
			label: 'Shipped',
			// color: 'text-purple-600 bg-purple-50',
		},
		{
			value: 'delivered',
			label: 'Delivered',
			// color: 'text-green-600 bg-green-50',
		},
		{
			value: 'canceled',
			label: 'Cancelled',
			//  color: 'text-red-600 bg-red-50'
		},
	];

	const handleSave = () => {
		onSave(order.id, selectedStatus, isPaid);
		onClose();
	};

	return (
		<div className='fixed inset-0 bg-insetBgColor bg-opacity-50 flex items-center justify-center z-50'>
			<div className='bg-box p-6 rounded-2xl max-w-md w-full mx-4'>
				<div className='flex justify-between items-center mb-4'>
					<h3 className='text-lg font-semibold'>Update Order Status</h3>
					<X size={20} className='cursor-pointer' onClick={onClose} />
				</div>

				<div className='mb-4'>
					<p className='text-sm text-primaryTextColor mb-2'>
						Order ID: {order.invoice}
					</p>
					<p className='text-sm text-primaryTextColor mb-4'>
						Customer: {order?.address?.name}
					</p>

					<label className='block text-sm font-medium text-primaryTextColor mb-2'>
						Select Status:
					</label>

					<div className='space-y-3'>
						{statusOptions.map(option => (
							<label
								key={option.value}
								className='flex items-center cursor-pointer'
							>
								<input
									type='radio'
									name='status'
									value={option.value}
									checked={selectedStatus === option.value}
									onChange={e => setSelectedStatus(e.target.value)}
									className='mr-3'
								/>
								<span
									className={`w-[140px] text-center px-4 py-1 rounded-full text-sm font-medium bg-gray-100 text-primaryTextColor uppercase`}
								>
									{option.label}
								</span>
							</label>
						))}
					</div>
					<div className='mt-4'>
						<h3 className='text-lg font-semibold mb-2'>
							Update Payment Status
						</h3>
						<div className='flex gap-2 items-center'>
							<input
								type='checkbox'
								checked={isPaid}
								onChange={e => setIsPaid(e.target.checked)}
							/>
							<span>Is Paid</span>
						</div>
					</div>
				</div>

				<div className='flex gap-3'>
					<button
						onClick={onClose}
						className='flex-1 border border-gray-300 text-primaryTextColor py-2 rounded-md cursor-pointer'
					>
						Cancel
					</button>
					<button
						onClick={handleSave}
						className='flex-1 bg-commonBtnBg hover:bg-commonBtnBgHover text-box py-2 rounded-md cursor-pointer'
					>
						Update Status
					</button>
				</div>
			</div>
		</div>
	);
};

export default OrderEditModal;
