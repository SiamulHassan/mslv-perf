// src/components/ProductsTable.tsx
'use client';

import { FC, useState } from 'react';
import {
	Square,
	ArrowUpDown,
	ChevronLeft,
	ChevronRight,
	Edit,
	Trash2,
	Plus,
	Funnel,
	Download,
} from 'lucide-react';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../table';
import { ProductPagination } from '../product-table';
import Skeleton from 'react-loading-skeleton';

export type Products = {
	id: string;
	category: string;
	subCategory: string;
	qty: number;
	price: string;
	date: string;
};

type ProductsTableProps = {
	products?: Products[];
	isLoading?: boolean;
};

const ProductsTable: FC<ProductsTableProps> = ({ products = [], isLoading }) => {
	// ✅ Pagination state
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 4;

	// Slice products based on currentPage
	const indexOfLast = currentPage * itemsPerPage;
	const indexOfFirst = indexOfLast - itemsPerPage;
	const currentReports = products.slice(indexOfFirst, indexOfLast);
	return (
		<div className='mx-auto'>
			{/* ✅ Desktop / Tablet Table View */}
			<div className='hidden md:block bg-box rounded-2xl shadow p-4'>
				{/* Top Controls */}
				<div className='flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4 gap-3'>
					{/* Left controls */}
					<div className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-[#f0f0ef] border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer'>
							Today Sales
						</button>
						<p className='border-r-2 border-commonBorderColor h-6 hidden md:block' />
						<button className='border-2 border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer'>
							All Sales
						</button>
						<p className='border-r-2 border-commonBorderColor h-6 hidden md:block' />
						<button className='border-2 border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={16} className='text-gray-600' />
							Sort
						</button>

						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
					</div>

					{/* Right controls */}
					<div className='flex flex-wrap gap-2 md:gap-4'>
						<button className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white px-3 md:px-4 py-1 md:py-2 rounded-md text-xs md:text-base flex items-center gap-2 cursor-pointer'>
							<Plus size={14} />
							Add Products
						</button>
					</div>
				</div>

				{/* border line */}
				<div className='border-b-2 mb-6'></div>

				{/* Table */}
				<Table>
					<TableHead>
						<TableRow>
							<TableHeader className='flex items-center gap-2'>
								<Square size={16} className='text-primaryTextColor' />
								ID
							</TableHeader>
							<TableHeader>Category</TableHeader>
							<TableHeader>Sub Category</TableHeader>
							<TableHeader>QTY</TableHeader>
							<TableHeader>Price</TableHeader>
							<TableHeader>Date</TableHeader>
							<TableHeader>Modify</TableHeader>
						</TableRow>
					</TableHead>

					{
						isLoading ? (
							<Skeleton />
						) : (
							<TableBody>
								{currentReports?.map((product, idx) => (
									<TableRow key={idx} className='text-primaryTextColor'>
										<TableCell className='flex items-center gap-2'>
											<Square size={16} className='text-primaryTextColor' />
											{product?.id}
										</TableCell>
										<TableCell>{product?.category}</TableCell>
										<TableCell>{product?.subCategory}</TableCell>
										<TableCell>{product?.qty}</TableCell>
										<TableCell>{product?.price}</TableCell>
										<TableCell>{product?.date}</TableCell>
										<TableCell className='flex gap-2 md:gap-3'>
											<Edit size={14} className='text-editColor cursor-pointer' />
											<Trash2 size={14} className='text-cancelColor cursor-pointer' />
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						)
					}

				</Table>

				{/* ✅ Pagination UI (only show if more than itemsPerPage) */}
				{products.length > itemsPerPage && (
					<div className="mt-6">
						<ProductPagination
							totalItems={products.length}
							itemsPerPage={itemsPerPage}
							currentPage={currentPage}
							onPageChange={setCurrentPage}
						/>
					</div>
				)}
			</div>

			{/* ✅ Mobile Controls + Card Layout */}
			<div className='md:hidden'>
				{/* Controls (mobile only) */}
				<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
					<div className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-white border-commonBorderColor px-3 py-1 rounded-md text-xs text-black font-medium cursor-pointer'>
							Today Sales
						</button>
						<button className='border-2 bg-white border-commonBorderColor px-3 py-1 rounded-md text-xs text-black font-medium cursor-pointer'>
							All Sales
						</button>
						<button className='border-2 bg-white border-commonBorderColor px-3 py-1 rounded-md text-xs text-black font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={14} className='text-gray-600' />
							Sort
						</button>
					</div>

					<div className='flex flex-wrap gap-2'>
						<button className='bg-commonBtnBg hover:bg-commonBtnBg duration-200 text-white px-3 py-1 rounded-md text-xs flex items-center gap-2 cursor-pointer'>
							<Plus size={12} />
							Add Products
						</button>
					</div>
				</div>

				{/* Cards */}
				<div className='grid grid-cols-1 gap-4'>
					{products.map((product, idx) => (
						<div key={idx} className='bg-box rounded-2xl shadow p-4'>
							<div className='flex items-center justify-between border-b border-commonBorderColor pb-2 mb-3'>
								<span className='font-semibold text-primaryTextColor flex items-center gap-2'>
									<Square size={16} className='text-gray-500' />
									{product.id}
								</span>
								<div className='flex gap-2'>
									<Edit size={14} className='text-editColor cursor-pointer' />
									<Trash2 size={14} className='text-cancelColor cursor-pointer' />
								</div>
							</div>

							<div className='grid grid-cols-2 gap-x-6 gap-y-3 text-sm'>
								<div>
									<p className='text-primaryTextColor font-semibold'>Category</p>
									<p className='text-gray-600'>{product?.category}</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>Sub Category</p>
									<p className='text-gray-600'>{product?.subCategory}</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>QTY</p>
									<p className='text-gray-600'>{product?.qty}</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>Price</p>
									<p className='text-gray-600'>{product?.price}</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>Date</p>
									<p className='text-gray-600'>{product?.date}</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default ProductsTable;
