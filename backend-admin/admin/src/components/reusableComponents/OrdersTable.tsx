'use client';

import { FC, useEffect, useState } from 'react';
import { Eye, Square, ArrowUpDown, Plus, Edit, Funnel, Download } from 'lucide-react';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../table';
import { ProductPagination } from '../product-table';
import { format } from 'date-fns';
import { OrderEditModal, OrderViewModal } from '../order-management';
import { useUpdateByIdMutation } from '@/app/store/services/commonApi';
import { Bounce, toast } from 'react-toastify';
import { ViewOrders } from '.';
import OrderAddModal from './OrderAddModal';

type OrdersTableProps = {
	orders: any;
	setFilter?: any;
	filter?: any;
};

const OrdersTable = ({ orders, setFilter, filter }: OrdersTableProps) => {
	// console.log('orders', orders);
	const [trigger, restult] = useUpdateByIdMutation();
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 4;
	const indexOfLast = currentPage * itemsPerPage;
	const indexOfFirst = indexOfLast - itemsPerPage;
	const currentProducts = orders.slice(indexOfFirst, indexOfLast);
	// console.log('current order viwe:', currentProducts);
	const [showForm, setShowForm] = useState(false);
	const [editingOrder, setEditingOrder] = useState(null);
	const [viewingOrder, setViewingOrder] = useState(null);

	// console.log(restult);
	const handleEditOrder = (order: any) => {
		setEditingOrder(order);
	};

	const handleViewOrder = (order: any) => {
		setViewingOrder(order);
	};

	const handleSaveStatus = (orderId, newStatus, isPaid) => {
		trigger({
			path: 'orders',
			id: orderId,
			body: { status: newStatus, isPaid },
		});
	};
	useEffect(() => {
		if (restult.isSuccess) {
			toast.success(`${restult?.data?.message}`, {
				position: 'top-right',
				autoClose: 1000,
				progress: undefined,
				theme: 'dark',
				transition: Bounce,
			});
		}
		if (restult.isError) {
			toast.error('Failed to update product');
		}
	}, [restult.isSuccess, restult.isError]);

	const calculateTotalQuantity = items => {
		return items.reduce((sum, item) => sum + item.qty, 0);
	};
	const [view, setView] = useState(false);

	const calculateQty = (order: any) => {
		const totalQty = order?.items.reduce(
			(acc: any, product: any) => acc + product.qty,
			0
		);
		return totalQty;
	};
	const [viewData, setViewData] = useState<any>(null);
	const handleView = (orderData: any) => {
		setViewData(orderData);
		setView(true);
	};

	return (
		<div>
			<div className='mx-auto'>
				{/* ✅ Desktop / Tablet Table View */}
				<div className='hidden md:block bg-box rounded-2xl shadow p-4'>
					{/* Top Controls */}
					<div className='flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4 gap-3'>
						{/* Left controls */}
						<div className='flex flex-wrap gap-2 items-center'>
							<button
								className={`border-2  ${filter == 'today' ? 'md:bg-[#f0f0ef]' : ''
									} border-commonBorderColor bg-gray-200 px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer`}
								onClick={() => setFilter('today')}
							>
								Today Order
							</button>
							{/* <p className='hidden md:block border-r-2 border-commonBorderColor h-6' /> */}
							{/* <button
								className={`border-2 ${
									filter == '' ? 'md:bg-[#f0f0ef]' : ''
								} border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer`}
								onClick={() => setFilter('')}
							>
								All Order
							</button> */}
							{/* <p className='hidden md:block border-r-2 border-commonBorderColor h-6' /> */}
							<button className='border-2 bg-box border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
								<ArrowUpDown size={16} className='text-gray-600' />
								Sort
							</button>

							<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
							<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
						</div>

						{/* Right controls */}
						<div className='flex flex-wrap gap-2 md:gap-4'>
							<button
								onClick={() => setShowForm(true)}
								className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white px-3 md:px-4 py-1 md:py-2 rounded-md text-xs md:text-base flex items-center gap-2 cursor-pointer'
							>
								<Plus size={14} />
								Add Order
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
									<Square size={16} className='text-gray-400' />
									ID
								</TableHeader>
								<TableHeader>Customer</TableHeader>
								<TableHeader>Mobile</TableHeader>
								<TableHeader>QTY</TableHeader>
								<TableHeader>Total</TableHeader>
								<TableHeader>Advance</TableHeader>
								<TableHeader>Date</TableHeader>
								<TableHeader>View</TableHeader>
							</TableRow>
						</TableHead>

						<TableBody>
							{currentProducts?.map((order: any, idx: number) => (
								<TableRow key={idx} className='text-primaryTextColor'>
									<TableCell className='flex items-center gap-2'>
										<Square size={16} className='text-gray-400' />
										{order?.invoice}
									</TableCell>
									<TableCell>{order?.address?.name}</TableCell>
									<TableCell>{order?.address?.phone}</TableCell>
									<TableCell>{calculateTotalQuantity(order?.items)}</TableCell>
									<TableCell>৳{order?.total}</TableCell>
									<TableCell>৳ {"-----"}</TableCell>
									{/* <TableCell>{order?.trackingNumber}</TableCell> */}
									{/* <TableCell>
										<span className='capitalize'>
											{order.status.replace('-', ' ')}
										</span>
									</TableCell> */}
									<TableCell>
										{order?.createdAt
											? format(new Date(order.createdAt), 'd MMMM, yyyy')
											: 'N/A'}
									</TableCell>
									<TableCell className='text-center flex items-center gap-4'>
										<Edit
											size={16}
											className='inline text-gray-600 cursor-pointer hover:text-editColor'
											onClick={() => handleEditOrder(order)}
										/>
										<Eye
											size={16}
											className='inline text-gray-600 cursor-pointer hover:text-doneColor'
											onClick={() =>
												handleViewOrder({
													order: order,
													discount: order?.discount,
												})
											}
										/>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>

					{/* Pagination */}
					{/* ✅ Pagination UI (only show if more than itemsPerPage) */}
					{orders.length > itemsPerPage && (
						<div className='mt-6'>
							<ProductPagination
								totalItems={orders.length}
								itemsPerPage={itemsPerPage}
								currentPage={currentPage}
								onPageChange={setCurrentPage}
							/>
						</div>
					)}

					{view && <ViewOrders setview={setView} viewData={viewData} />}
				</div>

				{/* ✅ Mobile Controls + Card Layout */}
				<div className='md:hidden'>
					{/* Controls (mobile only) */}
					<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
						<div className='flex flex-wrap gap-2 items-center'>
							<button className='border-2 bg-box border-commonBorderColor px-3 py-1 rounded-md text-xs text-primaryTextColor font-medium cursor-pointer'>
								Today Order
							</button>
							<button className='border-2 bg-box border-commonBorderColor px-3 py-1 rounded-md text-xs text-primaryTextColor font-medium cursor-pointer'>
								All Order
							</button>
							<button className='border-2 bg-box border-commonBorderColor px-3 py-1 rounded-md text-xs text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
								<ArrowUpDown size={14} className='text-gray-600' />
								Sort
							</button>
						</div>

						<div className='flex flex-wrap gap-2'>
							<button
								onClick={() => setShowForm(true)}
								className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white px-3 py-1 rounded-md text-xs flex items-center gap-2 cursor-pointer'
							>
								<Plus size={12} />
								Add Order
							</button>
						</div>
					</div>

					{/* Cards */}
					<div className='grid grid-cols-1 gap-4'>
						{currentProducts.map((order: any, idx: number) => (
							<div key={idx} className='bg-box rounded-2xl shadow p-4'>
								<div className='flex items-center justify-between border-b border-gray-100 pb-2 mb-3'>
									<span className='font-semibold text-primaryTextColor flex items-center gap-2'>
										<Square size={16} className='text-gray-400' />
										{order.invoice}
									</span>
									<div className='flex gap-2'>
										<Edit
											size={16}
											className='text-gray-600 cursor-pointer hover:text-editColor'
											onClick={() => handleEditOrder(order)}
										/>
										<Eye
											size={16}
											className='text-gray-600 cursor-pointer hover:text-doneColor'
											onClick={() => handleViewOrder(order)}
										/>
									</div>
								</div>

								<div className='grid grid-cols-2 gap-x-6 gap-y-3 text-base'>
									<div>
										<p className='text-primaryTextColor font-semibold'>
											Customer
										</p>
										<p className='text-gray-600'>{order?.address?.name}</p>
									</div>
									<div>
										<p className='text-primaryTextColor font-semibold'>
											Mobile
										</p>
										<p className='text-gray-600'>{order?.address?.phone}</p>
									</div>
									<div>
										<p className='text-primaryTextColor font-semibold'>QTY</p>
										<p className='text-gray-600'>
											{calculateTotalQuantity(order.items)}
										</p>
									</div>
									<div>
										<p className='text-primaryTextColor font-semibold'>Total</p>
										<p className='text-gray-600'>৳{order?.total}</p>
									</div>
									<div>
										<p className='text-primaryTextColor font-semibold'>
											Status
										</p>
										<p className='text-gray-600 capitalize'>
											{order?.status.replace('-', ' ')}
										</p>
									</div>
									<div>
										<p className='text-primaryTextColor font-semibold'>Date</p>
										<p className='text-gray-600'>
											{order?.createdAt
												? format(new Date(order.createdAt), 'd MMMM, yyyy')
												: 'N/A'}
										</p>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Modals */}
				{/* {showForm && <OrderAddModal onClose={() => setShowForm(false)} />} */}
				{editingOrder && (
					<OrderEditModal
						order={editingOrder}
						onClose={() => setEditingOrder(null)}
						onSave={handleSaveStatus}
					/>
				)}
				{viewingOrder && (
					<OrderViewModal
						order={viewingOrder}
						onClose={() => setViewingOrder(null)}
					/>
				)}
			</div>

			{showForm && <OrderAddModal setShowForm={setShowForm} />}
		</div>
	);
};

export default OrdersTable;
