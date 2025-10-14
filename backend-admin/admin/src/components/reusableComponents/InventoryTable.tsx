// src/components/InventoryTable.tsx
'use client';

import { FC, useState } from 'react';
import { ArrowUpDown, Download, Eye, Funnel, Square } from 'lucide-react';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../table';
import Skeleton from 'react-loading-skeleton';
import { ProductPagination } from '../product-table';

type InventoryTableProps = {
	items: any[];
	isLoading?: boolean;
};

const InventoryTable: FC<InventoryTableProps> = ({ items, isLoading }) => {

	// ✅ Pagination state
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 4;

	// Slice products based on currentPage
	const indexOfLast = currentPage * itemsPerPage;
	const indexOfFirst = indexOfLast - itemsPerPage;
	const currentInventory = items.slice(indexOfFirst, indexOfLast);

	return (
		<div className='mx-auto'>
			{/* ✅ Table for md+ screens (unchanged) */}
			<div className='hidden md:block bg-box rounded-2xl shadow p-4'>
				<ul className='flex items-center justify-between w-full pb-6 border-b-2 border-gray-300'>
					<li className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-[#f0f0ef] border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer'>
							Low Stock
						</button>
						<button className='border-2 border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={16} className='text-gray-600' />
							Sort
						</button>

						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
					</li>
					<li>
						<button className='px-6 py-2 bg-black text-white rounded-md '>See All</button>
					</li>
				</ul>

				<div className='mt-6'>
					<Table>
						<TableHead>
							<TableRow>
								<TableHeader className='flex items-center gap-2 whitespace-nowrap'>
									<Square size={16} className='text-gray-500' />
									ID
								</TableHeader>
								<TableHeader className='whitespace-nowrap'>Category</TableHeader>
								<TableHeader className='whitespace-nowrap'>Total</TableHeader>
								<TableHeader className='whitespace-nowrap'>Low Stock</TableHeader>
								<TableHeader className='whitespace-nowrap'>View</TableHeader>
							</TableRow>
						</TableHead>

						{
							isLoading ? (
								<Skeleton />
							) : (
								<TableBody>
									{currentInventory?.map((item, idx) => (
										<TableRow
											key={idx}
											className='text-gray-600 hover:bg-gray-50 transition-colors'
										>
											<TableCell className='flex items-center gap-2'>
												<Square size={16} className='text-gray-500' />
												{item?.id}
											</TableCell>
											<TableCell>{item?.category}</TableCell>
											<TableCell>{item?.qty}</TableCell>
											<TableCell>{item?.stock}</TableCell>
											<TableCell><Eye size={16}/></TableCell>
										</TableRow>
									))}
								</TableBody>
							)
						}
					</Table>
				</div>

				{/* ✅ Pagination UI (only show if more than itemsPerPage) */}
				{items.length > itemsPerPage && (
					<div className="mt-6">
						<ProductPagination
							totalItems={items.length}
							itemsPerPage={itemsPerPage}
							currentPage={currentPage}
							onPageChange={setCurrentPage}
						/>
					</div>
				)}
			</div>

			{/* outer */}
			<div className='hidden md:block bg-box rounded-2xl shadow p-4 mt-10'>
				<ul className='flex items-center justify-between w-full pb-6 border-b-2 border-gray-300'>
					<li className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-[#f0f0ef] border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer'>
							Out of Stock
						</button>
						<button className='border-2 border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={16} className='text-gray-600' />
							Sort
						</button>

						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
					</li>
					<li>
						<button className='px-6 py-2 bg-black text-white rounded-md '>See All</button>
					</li>
				</ul>

				<div className='mt-6'>
					<Table>
						<TableHead>
							<TableRow>
								<TableHeader className='flex items-center gap-2 whitespace-nowrap'>
									<Square size={16} className='text-gray-500' />
									ID
								</TableHeader>
								<TableHeader className='whitespace-nowrap'>Category</TableHeader>
								<TableHeader className='whitespace-nowrap'>QTY</TableHeader>
								<TableHeader className='whitespace-nowrap'>Stock</TableHeader>
								<TableHeader className='whitespace-nowrap'>Sales</TableHeader>
							</TableRow>
						</TableHead>

						{
							isLoading ? (
								<Skeleton />
							) : (
								<TableBody>
									{currentInventory?.map((item, idx) => (
										<TableRow
											key={idx}
											className='text-gray-600 hover:bg-gray-50 transition-colors'
										>
											<TableCell className='flex items-center gap-2'>
												<Square size={16} className='text-gray-500' />
												{item?.id}
											</TableCell>
											<TableCell>{item?.category}</TableCell>
											<TableCell>{item?.qty}</TableCell>
											<TableCell>{item?.stock}</TableCell>
											<TableCell>{item?.sales}</TableCell>
										</TableRow>
									))}
								</TableBody>
							)
						}
					</Table>
				</div>

				{/* ✅ Pagination UI (only show if more than itemsPerPage) */}
				{items.length > itemsPerPage && (
					<div className="mt-6">
						<ProductPagination
							totalItems={items.length}
							itemsPerPage={itemsPerPage}
							currentPage={currentPage}
							onPageChange={setCurrentPage}
						/>
					</div>
				)}
			</div>

			{/* ✅ Card layout for mobile (DashboardTable style) */}
			<div className='grid grid-cols-1 gap-4 md:hidden'>
				{items.map((item, idx) => (
					<div
						key={idx}
						className='bg-box border border-commonBorderColor rounded-xl p-4 shadow-sm'
					>
						{/* Card Header */}
						<div className='flex items-center gap-2 mb-3'>
							<Square size={16} className='text-gray-500' />
							<span className='font-semibold text-primaryTextColor'>
								ID: {item?.id}
							</span>
						</div>

						{/* Card Body */}
						<div className='grid grid-cols-2 gap-x-4 gap-y-2 text-sm'>
							<p>
								<span className='text-primaryTextColor font-semibold'>Category: </span>
								<span className='text-gray-600'>{item?.category}</span>
							</p>
							<p>
								<span className='text-primaryTextColor font-semibold'>QTY: </span>
								<span className='text-gray-600'>{item?.qty}</span>
							</p>
							<p>
								<span className='text-primaryTextColor font-semibold'>Stock: </span>
								<span className='text-gray-600'>{item?.stock}</span>
							</p>
							<p>
								<span className='text-primaryTextColor font-semibold'>Sales: </span>
								<span className='text-gray-600'>{item?.sales}</span>
							</p>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default InventoryTable;
