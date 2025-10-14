'use client';

import {
	Square,
	ArrowUpDown,
	ChevronLeft,
	ChevronRight,
	Edit,
	Trash2,
	Plus,
	Download,
	Upload,
	Funnel,
} from 'lucide-react';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../table';

type InventoryCategory = {
	items: any;
	category?: boolean;
	handleEdit?: any;
	handleDelete?: any;
};

const InventoryCategoryTable = ({
	items,
	category,
	handleEdit,
	handleDelete,
}: InventoryCategory) => {
	return (
		<div className='mx-auto'>
			{/* ✅ Desktop / Tablet Table View */}
			<div className='hidden md:block bg-box rounded-2xl shadow p-4'>
				{/* Top Controls */}
				<div className='flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4 gap-3'>
					{/* Left controls */}
					<div className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-[#f0f0ef] border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer'>
							Mens
						</button>
						<button className='border-2 border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={16} className='text-gray-600' />
							Sort
						</button>

						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
					</div>

					{/* Right controls */}
					<div className='flex flex-wrap gap-2 md:gap-4'>
						<button className='flex items-center gap-2 border-2 border-commonBorderColor px-2 md:px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor cursor-pointer'>
							<Download size={14} />
							Import
						</button>
						<button className='flex items-center gap-2 border-2 border-commonBorderColor px-2 md:px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor cursor-pointer'>
							<Upload size={14} />
							Export
						</button>
						<button className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white px-3 md:px-4 py-1 md:py-2 rounded-md text-xs md:text-base flex items-center gap-2 cursor-pointer'>
							<Plus size={14} />
							Add Products
						</button>
					</div>
				</div>

				{/* border line */}
				<div className='border-b-2 border-gray-300 mb-6'></div>

				{/* Table */}
				<Table>
					<TableHead>
						<TableRow>
							<TableHeader className='flex items-center gap-2'>
								<Square size={16} className='text-gray-500' />
								ID
							</TableHeader>
							<TableHeader>Category</TableHeader>
							{!category && (
								<>
									<TableHeader>Sub Category</TableHeader>
									<TableHeader>QTY</TableHeader>
									<TableHeader>Price</TableHeader>
								</>
							)}
							<TableHeader>Date</TableHeader>
							<TableHeader>Modify</TableHeader>
						</TableRow>
					</TableHead>

					<TableBody>
						{items?.map((item: any, i: number) => (
							<TableRow
								key={item?.id}
								className='text-primaryTextColor hover:bg-gray-50 transition-colors'
							>
								<TableCell className='flex items-center gap-2'>
									<Square size={16} className='text-gray-500' />
									{i + 1}
								</TableCell>
								<TableCell>{item?.category || item?.name}</TableCell>
								{!category && (
									<>
										<TableCell>{item?.subCategory}</TableCell>
										<TableCell>{item?.qty}</TableCell>
										<TableCell>{item?.price}</TableCell>
									</>
								)}
								<TableCell>{item?.createdAt ? new Date(item?.createdAt).toLocaleDateString() : '-'}</TableCell>
								{/* <TableCell>{item?.createdAt.split("T")[0]}</TableCell> */}
								<TableCell className='flex gap-2 md:gap-3'>
									<Edit
										size={14}
										onClick={() => handleEdit(item?.id)}
										className='text-editColor cursor-pointer'
									/>
									<Trash2
										size={14}
										onClick={() => handleDelete(item?.id)}
										className='text-cancelColor cursor-pointer'
									/>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>

				{/* Pagination */}
				<div className='flex flex-col md:flex-row justify-between items-center mt-4 gap-3'>
					<p className='text-xs md:text-sm text-gray-800 font-medium'>
						Showing 1 of {items?.length}
					</p>
					<div className='flex items-center gap-1 md:gap-2'>
						<button className='border-2 border-commonBorderColor px-2 md:px-3 py-1 rounded-md text-xs md:text-sm hover:bg-gray-100 cursor-pointer'>
							<ChevronLeft size={16} className='text-gray-600' />
						</button>
						{[1, 2, 3, 4, 5].map(num => (
							<button
								key={num}
								className='px-2 md:px-3 py-1 rounded-md text-xs md:text-sm text-gray-600 hover:bg-gray-100 cursor-pointer'
							>
								{num}
							</button>
						))}
						<button className='border-2 border-commonBorderColor px-2 md:px-3 py-1 rounded-md text-xs md:text-sm hover:bg-gray-100 cursor-pointer'>
							<ChevronRight size={16} className='text-gray-600' />
						</button>
					</div>
				</div>
			</div>

			{/* ✅ Mobile Controls + Card Layout */}
			<div className='md:hidden'>
				{/* Controls (mobile only) */}
				<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
					<div className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-white border-commonBorderColor px-3 py-1 rounded-md text-xs text-primaryTextColor font-medium cursor-pointer'>
							Mens
						</button>
						<button className='border-2 bg-white border-commonBorderColor px-3 py-1 rounded-md text-xs text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={14} className='text-gray-600' />
							Sort
						</button>
					</div>

					<div className='flex flex-wrap gap-2'>
						<button className='flex items-center bg-white gap-2 border-2 border-commonBorderColor px-2 py-1 rounded-md text-xs text-primaryTextColor cursor-pointer'>
							<Download size={12} />
							Import
						</button>
						<button className='flex items-center gap-2 bg-white border-2 border-commonBorderColor px-2 py-1 rounded-md text-xs text-primaryTextColor cursor-pointer'>
							<Upload size={12} />
							Export
						</button>
						<button className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white px-3 py-1 rounded-md text-xs flex items-center gap-2 cursor-pointer'>
							<Plus size={12} />
							Add Products
						</button>
					</div>
				</div>

				{/* Cards */}
				<div className='grid grid-cols-1 gap-4'>
					{items?.map((item, idx) => (
						<div key={idx} className='bg-box rounded-2xl shadow p-4'>
							<div className='flex items-center justify-between border-b border-commonBorderColor pb-2 mb-3'>
								<span className='font-semibold text-primaryTextColor flex items-center gap-2'>
									<Square size={16} className='text-gray-500' />
									{item.id}
								</span>
								<div className='flex gap-2'>
									<Edit size={14} className='text-editColor cursor-pointer' />
									<Trash2
										size={14}
										className='text-cancelColor cursor-pointer'
									/>
								</div>
							</div>

							<div className='grid grid-cols-2 gap-x-6 gap-y-3 text-sm'>
								<div>
									<p className='text-primaryTextColor font-semibold'>
										Category
									</p>
									<p className='text-gray-600'>{item?.category}</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>
										Sub Category
									</p>
									<p className='text-gray-600'>{item?.subCategory}</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>QTY</p>
									<p className='text-gray-600'>{item?.qty}</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>Price</p>
									<p className='text-gray-600'>{item?.price}</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>Date</p>
									<p className='text-gray-600'>{item?.date}</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default InventoryCategoryTable;
