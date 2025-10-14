'use client';

import { ArrowUpDown, ChevronLeft, ChevronRight, Download, Funnel } from 'lucide-react';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../table';
import { useGetAllQuery } from '@/app/store/services/commonApi';
import { ProductPagination } from '../product-table';
import { useState } from 'react';
import Skeleton from 'react-loading-skeleton';

const sampleRows = [
	{
		id: '#1002',
		name: 'Date',
		qty: 1,
		customer: 'Customer',
		total: '$449.00',
		view: 'Date',
	},
	{
		id: '#1004',
		name: 'Date',
		qty: 1,
		customer: 'Customer',
		total: '$449.00',
		view: 'Date',
	},
	{
		id: '#1007',
		name: 'Date',
		qty: 1,
		customer: 'Customer',
		total: '$449.00',
		view: 'Date',
	},
	{
		id: '#1009',
		name: 'Date',
		qty: 1,
		customer: 'Customer',
		total: '$449.00',
		view: 'Date',
	},
	{
		id: '#1011',
		name: 'Date',
		qty: 1,
		customer: 'Customer',
		total: '$449.00',
		view: 'Date',
	},
	{
		id: '#1013',
		name: 'Date',
		qty: 1,
		customer: 'Customer',
		total: '$449.00',
		view: 'Date',
	},
	{
		id: '#1015',
		name: 'Date',
		qty: 1,
		customer: 'Customer',
		total: '$449.00',
		view: 'Date',
	},
	{
		id: '#1018',
		name: 'Date',
		qty: 1,
		customer: 'Customer',
		total: '$449.00',
		view: 'Date',
	},
	{
		id: '#1019',
		name: 'Date',
		qty: 1,
		customer: 'Customer',
		total: '$449.00',
		view: 'Date',
	},
];


export default function DashboardTable() {
	const { data: orders, isLoading } = useGetAllQuery({
		path: 'orders',
		filters: { filterByDate: 'today' },
	});
	console.log(orders)
	const getToalQty = (order: any) => {
		const totalQty = order?.items?.reduce(
			(acc: any, item: any) => acc + item?.qty,
			0
		);
		return totalQty;
	};

	// console.log('today orders:::::', data?.orders?.doc);

	// ✅ Pagination state
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 4;

	// Slice products based on currentPage
	const indexOfLast = currentPage * itemsPerPage;
	const indexOfFirst = indexOfLast - itemsPerPage;
	const currentInventory = orders?.orders?.doc.slice(indexOfFirst, indexOfLast);

	return (
		<div>
			{/* ✅ Table for md+ (unchanged from your code) */}
			<div className='hidden md:block bg-box rounded-2xl shadow p-6 overflow-hidden'>
				{/* Header */}
				<div className='flex items-center justify-between'>
					<div className='flex flex-wrap gap-2 items-center mb-6'>
						<select className='border-2 bg-[#f0f0ef] border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-black font-medium cursor-pointer'>
							<option value=""> Today Order </option>
							<option value=""> Yestarday </option>
							<option value=""> Tomorrow </option>
						</select>
						<button className='border-2 bg-box border-commonBorderColor px-6 py-1 rounded-md text-xs md:text-base text-black font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={16} className='text-gray-600' />
							Sort
						</button>

						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
					</div>

					<div className='bg-background px-4 py-1 text-xs md:text-base text-black font-medium cursor-pointer'>
						Total: 100
					</div>
				</div>

				{/* Table */}
				<Table>
					<TableHead>
						<TableRow>
							<TableHeader className='flex items-center gap-3'>
								<input type='checkbox' className='form-checkbox' />
								Order
							</TableHeader>
							{/* <TableHeader>Order</TableHeader> */}
							<TableHeader>Name</TableHeader>
							{/* <TableHeader>Tracking Number</TableHeader> */}
							<TableHeader>QTY</TableHeader>
							<TableHeader>Total</TableHeader>
							<TableHeader>Advance</TableHeader>
							<TableHeader>pay Types</TableHeader>
							{/* <TableHeader>Customer</TableHeader>
							<TableHeader>Total</TableHeader> */}
							<TableHeader>View</TableHeader>
						</TableRow>
					</TableHead>

					{
						isLoading ? (
							<Skeleton />
						) : (
							<TableBody>
								{currentInventory?.map((row: any, idx: number) => (
									<TableRow
										key={idx}
										className='hover:bg-gray-50 text-primaryTextColor'
									>
										<TableCell className='text-gray-400'>
											<input type='checkbox' className='form-checkbox' />
										</TableCell>
										<TableCell>{row?.invoice ?? "---"}</TableCell>
										<TableCell>{row?.name}</TableCell>
										<TableCell>{getToalQty(row)}</TableCell>
										{/* <TableCell>
											{row?.address?.name ? row?.address?.name : '--'}
										</TableCell> */}
										<TableCell>{row?.total}</TableCell>
										<TableCell>{row?.advance}</TableCell>
										<TableCell>{row?.payTypes}</TableCell>
										<TableCell>{row?.view ? row.view : '--'}</TableCell>
									</TableRow>
								))}
							</TableBody>
						)
					}
				</Table>

				{/* ✅ Pagination UI (only show if more than itemsPerPage) */}
				{orders?.orders?.doc?.length > itemsPerPage && (
					<div className="mt-6">
						<ProductPagination
							totalItems={orders?.orders?.doc?.length}
							itemsPerPage={itemsPerPage}
							currentPage={currentPage}
							onPageChange={setCurrentPage}
						/>
					</div>
				)}
			</div>

			{/* ✅ Card layout only for mobile */}
			<div className='grid grid-cols-1 gap-4 md:hidden'>
				{sampleRows.map((row, idx) => (
					<div
						key={idx}
						className='bg-box border border-gray-200 rounded-xl p-4 shadow-sm'
					>
						{/* Card Header */}
						<div className='flex justify-between items-center mb-3'>
							<span className='font-semibold text-gray-800'>
								Order: {row?.id}
							</span>
							<input type='checkbox' className='form-checkbox text-gray-400' />
						</div>

						{/* Card Body */}
						<div className='text-base space-y-4'>
							<div className='flex justify-between items-center'>
								<p>
									<span className='text-primaryTextColor font-semibold'>
										Name:{' '}
									</span>
									<span className='text-gray-600'>{row?.name}</span>
								</p>
								<p>
									<span className='text-primaryTextColor font-semibold'>
										QTY:{' '}
									</span>
									<span className='text-gray-600'>{row?.qty}</span>
								</p>
							</div>
							<div className='flex justify-between items-center'>
								<p>
									<span className='text-primaryTextColor font-semibold'>
										Customer:{' '}
									</span>
									<span className='text-gray-600'>{row?.customer}</span>
								</p>
								<p>
									<span className='text-primaryTextColor font-semibold'>
										Total:{' '}
									</span>
									<span className='text-gray-600'>{row?.total}</span>
								</p>
							</div>
							<p className='col-span-2'>
								<span className='text-primaryTextColor font-semibold'>
									View:{' '}
								</span>
								<span className='text-gray-600'>{row?.view}</span>
							</p>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
