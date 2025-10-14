// src/components/CustomersTable.tsx
'use client';

import { useState } from 'react';
import {
	ArrowUpDown,
	Eye,
	ChevronLeft,
	ChevronRight,
	Plus,
	Square,
	Edit,
	Download,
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
import Link from 'next/link';
import { useGetAllQuery } from '@/app/store/services/commonApi';
import { AddCustomerModal, ViewCustomer } from '../customer';
import { ProductPagination } from '../product-table';

// ✅ Customer type
export type Customer = {
	id: string;
	name: string;
	mobile: string;
	order: number;
	total: string;
	grade: string;
	status: boolean;
};

export default function CustomersTable() {
	// const [customers] = useState<Customer[]>([
	// 	{
	// 		id: '#1002',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 3,
	// 		total: '৳ 9999',
	// 		grade: 'A+',
	// 		status: true,
	// 	},
	// 	{
	// 		id: '#1004',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 5,
	// 		total: '৳ 9999',
	// 		grade: 'B',
	// 		status: false,
	// 	},
	// 	{
	// 		id: '#1007',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 15,
	// 		total: '৳ 9999',
	// 		grade: 'C',
	// 		status: true,
	// 	},
	// 	{
	// 		id: '#1009',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 12,
	// 		total: '৳ 9999',
	// 		grade: 'A+',
	// 		status: false,
	// 	},
	// 	{
	// 		id: '#1011',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 18,
	// 		total: '৳ 9999',
	// 		grade: 'B',
	// 		status: true,
	// 	},
	// 	{
	// 		id: '#1013',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 20,
	// 		total: '৳ 9999',
	// 		grade: 'C',
	// 		status: false,
	// 	},
	// 	{
	// 		id: '#1015',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 25,
	// 		total: '৳ 9999',
	// 		grade: 'A+',
	// 		status: true,
	// 	},
	// 	{
	// 		id: '#1018',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 5,
	// 		total: '৳ 9999',
	// 		grade: 'B',
	// 		status: true,
	// 	},
	// 	{
	// 		id: '#1019',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 30,
	// 		total: '৳ 9999',
	// 		grade: 'C',
	// 		status: false,
	// 	},
	// 	{
	// 		id: '#1021',
	// 		name: 'Rofique',
	// 		mobile: '01 222 333 444',
	// 		order: 110,
	// 		total: '৳ 9999',
	// 		grade: 'A+',
	// 		status: true,
	// 	},
	// ]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	// const [viewData, setViewData] = useState(null);
	const [viewModal, setViewModal] = useState(false);
	const [userId, setUserId] = useState();

	const [sortValue, setSortValue] = useState('-createdAt');
	const customersData = useGetAllQuery({
		path: 'auth',
		limit: 10,
		sort: sortValue,
	});

	// ✅ Pagination State
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 4;

	// ✅ Paginated slice
	const indexOfLast = currentPage * itemsPerPage;
	const indexOfFirst = indexOfLast - itemsPerPage;

	const currentCustomers = customersData?.data?.users?.slice(
		indexOfFirst,
		indexOfLast
	);

	return (
		<div className='mx-auto'>
			{isModalOpen && (
				<AddCustomerModal
					isModalOpen={isModalOpen}
					setIsModalOpen={setIsModalOpen}
					id={userId}
				/>
			)}
			{/* {viewModal && (
				<ViewCustomer contactData={viewData} setViewModal={setViewModal} />
			)} */}
			{/* ✅ Desktop / Tablet Table View */}
			<div className='hidden md:block  rounded-2xl shadow p-4 bg-box'>
				{/* Top Controls */}
				<div className='flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4 gap-3'>
					<div className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-background border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer'>
							All Customer
						</button>
						<p className='hidden md:block border-r-2 border-commonBorderColor h-6' />
						<button
							onClick={() =>
								setSortValue(
									sortValue == '-createdAt' ? 'createdAt' : '-createdAt'
								)
							}
							className='border-2 border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'
						>
							<ArrowUpDown size={16} className='text-gray-600' />
							Sort
						</button>

						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
					</div>

					<div className='flex flex-wrap gap-2 md:gap-4'>
						{/* <Link href={'/customer-management/add-customer-management'}> */}
						<button
							onClick={() => setIsModalOpen(!isModalOpen)}
							className='bg-commonBtnBg hover:bg-commonBtnBgHover text-box px-3 md:px-4 py-1 md:py-2 rounded-md text-xs md:text-base flex items-center gap-2 cursor-pointer'
						>
							<Plus size={14} />
							Add Customer
						</button>
						{/* </Link> */}
					</div>
				</div>

				<div className='border-b-2 mb-6'></div>

				<Table>
					<TableHead>
						<TableRow>
							<TableHeader>Name</TableHeader>
							<TableHeader>Email</TableHeader>
							<TableHeader>Mobile</TableHeader>
							<TableHeader>Order</TableHeader>
							<TableHeader>Total Buy</TableHeader>
							<TableHeader>Pay Types</TableHeader>
							<TableHeader>Grade</TableHeader>
							<TableHeader>Status</TableHeader>
							<TableHeader>View</TableHeader>
						</TableRow>
					</TableHead>

					<TableBody>
						{currentCustomers?.map((cust: any, idx: number) => (
							<TableRow key={idx} className='text-gray-600'>
								<TableCell>{cust?.name ? cust?.name : '--'}</TableCell>
								<TableCell>{cust?.email ? cust?.email : '--'}</TableCell>
								<TableCell>{cust?.phone ? cust?.phone : '--'}</TableCell>
								<TableCell>{cust?.order ? cust?.order : '--'}</TableCell>
								<TableCell>{cust?.total ? cust?.total : '--'}</TableCell>
								<TableCell>{cust?.payType ? cust?.payType : '--'}</TableCell>
								<TableCell>{cust?.grade ? cust?.grade : '--'}</TableCell>
								<TableCell>
									{cust.isActive && <span className='text-doneColor'>✔</span>}
									{cust.isDeleted && (
										<span className='text-cancelColor'>✖</span>
									)}
								</TableCell>
								<TableCell className='text-center flex items-center gap-4'>
									<Link
										href='/customer-management/add-customer-management'>
										<Eye
											// onClick={() => {
											// setViewModal(true);
											// setViewData(cust);
											// }}
											size={16}
											className='inline text-gray-600 cursor-pointer'
										/>
									</Link>
									<Edit
										onClick={() => {
											setUserId(cust?.id);
											setIsModalOpen(true);
										}}
										size={16}
										className='inline text-gray-600 cursor-pointer'
									/>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>

				{/* ✅ Pagination */}
				{customersData?.data?.users.length > itemsPerPage && (
					<div className='mt-6'>
						<ProductPagination
							totalItems={customersData?.data?.users.length}
							itemsPerPage={itemsPerPage}
							currentPage={currentPage}
							onPageChange={setCurrentPage}
						/>
					</div>
				)}
			</div>

			{/* ✅ Mobile View (Cards) */}
			<div className='md:hidden'>
				{/* Controls */}
				<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
					<div className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-background border-commonBorderColor px-3 py-1 rounded-md text-xs text-primaryTextColor font-medium cursor-pointer'>
							All Customer
						</button>
						<button className='border-2 border-commonBorderColor bg-box px-3 py-1 rounded-md text-xs text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={14} className='text-gray-600' />
							Sort
						</button>
					</div>

					<Link href={'/customer-management/add-customer-management'}>
						<button className='bg-black text-box px-3 py-1 rounded-md text-xs flex items-center gap-2 cursor-pointer'>
							<Plus size={12} />
							Add Customer
						</button>
					</Link>
				</div>

				{/* Cards */}
				<div className='grid grid-cols-1 gap-4'>
					{currentCustomers?.map((cust: any, idx: number) => (
						<div key={idx} className='bg-box rounded-2xl shadow p-4'>
							{/* <div className='flex items-center justify-between border-b border-gray-100 pb-2 mb-3'>
								<span className='font-semibold flex gap-2 items-center text-gray-800'>
									<Square size={16} className='text-gray-500' />
									{cust.id}
								</span>
								<Eye size={16} className='text-gray-600 cursor-pointer' />

								<TableCell>{cust?.grade ? cust?.grade : '--'}</TableCell>

							</div> */}

							<div className='grid grid-cols-2 gap-x-6 gap-y-3 text-sm'>
								<div>
									<p className='text-primaryTextColor font-semibold'>Name</p>
									<p className='text-gray-600'>
										{cust?.name ? cust?.name : '--'}
									</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>Mobile</p>
									<p className='text-gray-600'>
										{cust?.email ? cust?.email : '--'}
									</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>Orders</p>
									<p className='text-gray-600'>
										{cust?.phone ? cust?.phone : '--'}
									</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>
										Total Buy
									</p>
									<p className='text-gray-600'>
										{cust?.order ? cust?.order : '--'}
									</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>Grade</p>
									<p className='text-gray-600'>
										{cust?.grade ? cust?.grade : '--'}
									</p>
								</div>
								<div>
									<p className='text-primaryTextColor font-semibold'>Status</p>
									<p
										className={`${cust.isActive == true && 'text-doneColor'} ${cust.isDeleted == true && 'text-cancelColor'
											}`}
									>
										{cust.isActive == true && 'Active'}
										{cust.isDeleted == true && 'Inactive'}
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
