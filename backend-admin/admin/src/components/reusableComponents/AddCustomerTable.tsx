'use client';

import { useState } from 'react';
import { ArrowUpDown, Plus, Eye, Square, Funnel, Download } from 'lucide-react';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../table';

// Customer Order type for the table
export type CustomerOrder = {
	id: string;
	billingPeriod: string;
	order: number;
	totalBuy: string;
	status: 'Received' | 'Cancelled';
};

export default function AddCustomerTable() {
	const [orders] = useState<CustomerOrder[]>([
		{
			id: '#1002',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 3,
			totalBuy: '৳ 9999',
			status: 'Received',
		},
		{
			id: '#1004',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 5,
			totalBuy: '৳ 9999',
			status: 'Received',
		},
		{
			id: '#1007',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 15,
			totalBuy: '৳ 9999',
			status: 'Received',
		},
		{
			id: '#1009',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 12,
			totalBuy: '৳ 9999',
			status: 'Received',
		},
		{
			id: '#1011',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 18,
			totalBuy: '৳ 9999',
			status: 'Received',
		},
		{
			id: '#1013',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 20,
			totalBuy: '৳ 9999',
			status: 'Received',
		},
		{
			id: '#1015',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 25,
			totalBuy: '৳ 9999',
			status: 'Cancelled',
		},
		{
			id: '#1018',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 5,
			totalBuy: '৳ 9999',
			status: 'Received',
		},
		{
			id: '#1019',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 30,
			totalBuy: '৳ 9999',
			status: 'Received',
		},
		{
			id: '#1021',
			billingPeriod: '1 Jun to 20 Jun 2025',
			order: 110,
			totalBuy: '৳ 9999',
			status: 'Received',
		},
	]);

	return (
		<div className='mx-auto'>
			{/* ✅ Desktop / Tablet Table View */}
			<div className='hidden md:block bg-box rounded-2xl shadow-lg p-4'>
				{/* Top Controls */}
				<div className='flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4'>
					{/* Left controls */}
					<div className='flex flex-wrap gap-3 items-center'>
						<button className='bg-gray-100 border-2 border-commonBorderColor px-4 py-2 rounded-lg text-sm font-medium text-primaryTextColor cursor-pointer'>
							All Customer
						</button>
						<button className='border-2 border-commonBorderColor px-4 py-2 rounded-lg text-sm font-medium text-primaryTextColor flex items-center gap-2 hover:bg-gray-50 cursor-pointer'>
							<ArrowUpDown size={16} className='text-gray-600' />
							Sort
						</button>
						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
					</div>

					{/* Right controls */}
					<div className='flex gap-3'>
						<button className='bg-black text-box px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer'>
							<Plus size={16} />
							Add Customer
						</button>
					</div>
				</div>
				<p className='border-b-2 mb-6'></p>

				{/* Table */}
				<div className='overflow-x-auto'>
					<Table>
						<TableHead>
							<TableRow className='border-b-2'>
								<TableHeader className='text-center font-semibold text-primaryTextColor py-4'>
									<div className='flex items-center justify-center gap-4'>
										<input
											type='checkbox'
											className='w-4 h-4 rounded border-gray-300'
										/>
										<span>ID</span>
									</div>
								</TableHeader>
								<TableHeader className='text-center font-semibold text-primaryTextColor py-4'>
									Billing Period
								</TableHeader>
								<TableHeader className='text-center font-semibold text-primaryTextColor py-4'>
									Order
								</TableHeader>
								<TableHeader className='text-center font-semibold text-primaryTextColor py-4'>
									Total Buy
								</TableHeader>
								<TableHeader className='text-center font-semibold text-primaryTextColor py-4'>
									Status
								</TableHeader>
							</TableRow>
						</TableHead>

						<TableBody>
							{orders.map((order, idx) => (
								<TableRow key={idx} className='border-b hover:bg-gray-50'>
									<TableCell className='py-4 text-center'>
										<div className='flex items-center justify-center gap-2'>
											<input
												type='checkbox'
												className='w-4 h-4 rounded border-commonBorderColor'
											/>
											<span className='font-medium text-primaryTextColor'>
												{order?.id}
											</span>
										</div>
									</TableCell>
									<TableCell className='py-4 text-primaryTextColor text-center'>
										{order?.billingPeriod}
									</TableCell>
									<TableCell className='py-4 text-primaryTextColor text-center'>
										{order?.order}
									</TableCell>
									<TableCell className='py-4 text-primaryTextColor text-center'>
										{order?.totalBuy}
									</TableCell>
									<TableCell className='py-4 text-center'>
										<span
											className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${order?.status === 'Received'
													? 'bg-green-100 text-doneColor border border-green-200'
													: 'bg-red-100 text-cancelColor border border-red-200'
												}`}
										>
											{order?.status}
										</span>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>

				{/* Pagination */}
				<div className='flex flex-col md:flex-row justify-between items-center mt-6 gap-4'>
					<p className='text-sm text-gray-600 font-medium'>Showing 1 of 5</p>
					<div className='flex items-center gap-2'>
						<button className='border-2 border-gray-300 text-gray-600 px-3 py-1 rounded-lg text-sm hover:bg-gray-50 transition-colors cursor-pointer'>
							&lt;
						</button>
						{[1, 2, 3, 4, 5].map(num => (
							<button
								key={num}
								className={`px-3 py-1 rounded-lg text-sm transition-colors cursor-pointer ${num === 1
										? 'bg-gray-300 text-gray-700'
										: 'text-gray-600 hover:bg-gray-100'
									}`}
							>
								{num}
							</button>
						))}
						<button className='border-2 border-gray-300 text-gray-600 px-3 py-1 rounded-lg text-sm hover:bg-gray-50 transition-colors cursor-pointer'>
							&gt;
						</button>
					</div>
				</div>
			</div>

			{/* ✅ Mobile View (Cards) */}
			<div className='md:hidden'>
				{/* Controls */}
				<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
					<div className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-white border-gray-300 px-3 py-1 rounded-md text-xs text-black font-medium cursor-pointer'>
							All Customer
						</button>
						<button className='border-2 border-gray-300 bg-white px-3 py-1 rounded-md text-xs text-black font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={14} className='text-gray-600' />
							Sort
						</button>
					</div>

					<button className='bg-black text-white px-3 py-1 rounded-md text-xs flex items-center gap-2 cursor-pointer'>
						<Plus size={12} />
						Add Customer
					</button>
				</div>

				{/* Cards */}
				<div className='grid grid-cols-1 gap-4'>
					{orders.map((order, idx) => (
						<div key={idx} className='bg-white rounded-2xl shadow p-4'>
							{/* Header */}
							<div className='flex items-center gap-2 border-b border-gray-100 pb-2 mb-3'>
								<Square size={16} className='text-gray-500' />
								<span className='font-semibold text-gray-800'>{order?.id}</span>
							</div>

							{/* Details */}
							<div className='grid grid-cols-2 gap-x-6 gap-y-3 text-sm'>
								<div>
									<p className='text-gray-800 font-semibold'>Billing</p>
									<p className='text-gray-600'>{order?.billingPeriod}</p>
								</div>
								<div>
									<p className='text-gray-800 font-semibold'>Orders</p>
									<p className='text-gray-600'>{order?.order}</p>
								</div>
								<div>
									<p className='text-gray-800 font-semibold'>Total Buy</p>
									<p className='text-gray-600'>{order?.totalBuy}</p>
								</div>
								<div>
									<p className='text-gray-800 font-semibold'>Status</p>
									<p
										className={
											order.status === 'Received'
												? 'text-green-600'
												: 'text-red-600'
										}
									>
										{order?.status}
									</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
