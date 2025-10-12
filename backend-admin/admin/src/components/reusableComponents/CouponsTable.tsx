'use client';
import {
	Square,
	ChevronLeft,
	ChevronRight,
	Edit,
	Trash2,
	Check,
	X,
} from 'lucide-react';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../table';
import { useDeleteByIdMutation } from '@/app/store/services/commonApi';
import { Bounce, toast } from 'react-toastify';
import { useState } from 'react';
import { ProductPagination } from '../product-table';

export type Coupon = {
	id: string;
	category: string;
	minOrder: string;
	value: string;
	usesLeft: string;
	expire: string;
	status: boolean;
};

type CouponsTableProps = {
	coupons: any;
	setEditData: any;
};

const CouponsTable = ({ coupons, setEditData }: CouponsTableProps) => {
	const [deleteCpupon] = useDeleteByIdMutation()

	// ✅ Pagination states
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 5; // show 5 coupons per page
	const indexOfLast = currentPage * itemsPerPage;
	const indexOfFirst = indexOfLast - itemsPerPage;

	const mainCategory = coupons?.data?.map(({ category, ...rest }) => ({
		...rest,
		categoryName: category?.name || null,
	}));

	const currentCoupons = mainCategory?.slice(indexOfFirst, indexOfLast);
	console.log(currentCoupons);
	const handleDelete = (id: any) => {
		try {
			const res = deleteCpupon({ path: 'coupons', id: id });
			console.log(res)
			if (res) {
				toast.success('Coupon Deleted Successfully', {
					position: "top-right",
					autoClose: 1000,
					progress: undefined,
					theme: "dark",
					transition: Bounce,
				});
			}
		} catch (error) {
			console.log(error);
		}
	}

	const handleEdit = (data: any) => {
		setEditData(data)
	}

	return (
		<div className='mx-auto'>
			{/* ✅ Desktop / Tablet Table View */}
			<div className='hidden md:block bg-box rounded-2xl shadow p-4 overflow-x-auto'>
				<Table>
					<TableHead>
						<TableRow>
							<TableHeader>
								<div className='flex items-center gap-2'>
									<Square size={18} className='text-commonBorderColor' />
									Coupon Name
								</div>
							</TableHeader>
							<TableHeader>Category</TableHeader>
							<TableHeader>Min Order</TableHeader>
							<TableHeader>Value</TableHeader>
							<TableHeader>Uses Left</TableHeader>
							<TableHeader>Expire Date</TableHeader>
							<TableHeader>Status</TableHeader>
							<TableHeader>Modify</TableHeader>
						</TableRow>
					</TableHead>

					<TableBody>
						{currentCoupons?.map((coupon: any) => (
							<TableRow key={coupon.id}>
								<TableCell>
									<div className='flex items-center gap-2'>
										<Square size={18} className='text-gray-500' />
										{coupon.name}
									</div>
								</TableCell>
								<TableCell>{coupon?.categoryName}</TableCell>
								<TableCell>{coupon?.minOrderValue}</TableCell>
								<TableCell>{coupon?.discountValue}</TableCell>
								<TableCell>{coupon?.maxUse}</TableCell>
								<TableCell>{coupon?.validTill ? new Date(coupon.validTill).toISOString().split("T")[0] : "-"}</TableCell>
								<TableCell>
									{coupon?.isActive ? (
										<Check size={18} className='text-doneColor' />
									) : (
										<X size={18} className='text-cancelColor' />
									)}
								</TableCell>
								<TableCell>
									<div className='flex gap-3'>
										<Edit size={16} onClick={() => handleEdit(coupon)} className='text-editColor cursor-pointer' />
										<Trash2 onClick={() => handleDelete(coupon.id)} size={16} className='text-cancelColor cursor-pointer' />
									</div>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>

				{/* Pagination */}
				{mainCategory?.length > itemsPerPage && (
					<div className='mt-6'>
						<ProductPagination
							totalItems={mainCategory?.length}
							itemsPerPage={itemsPerPage}
							currentPage={currentPage}
							onPageChange={setCurrentPage}
						/>
					</div>
				)}
			</div>

			{/* ✅ Mobile Card View */}
			<div className='md:hidden grid grid-cols-1 gap-4'>
				{currentCoupons?.map((coupon: any) => (
					<div key={coupon.id} className='bg-white rounded-2xl shadow p-4'>
						{/* Header */}
						<div className='flex items-center justify-between border-b border-gray-100 pb-2 mb-3'>
							<span className='font-semibold text-gray-800 flex items-center gap-2'>
								<Square size={16} className='text-gray-500' />
								{coupon.id}
							</span>
							<div className='flex gap-2'>
								<Edit size={14} className='text-blue-500 cursor-pointer' />
								<Trash2 onClick={() => handleDelete(coupon.id)} size={14} className='text-red-500 cursor-pointer' />
							</div>
						</div>

						{/* Body */}
						<div className='grid grid-cols-2 gap-x-6 gap-y-3 text-sm'>
							<div>
								<p className='text-gray-800 font-semibold'>Category</p>
								<p className='text-gray-600'>{coupon?.category}</p>
							</div>
							<div>
								<p className='text-gray-800 font-semibold'>Min Order</p>
								<p className='text-gray-600'>{coupon?.minOrder}</p>
							</div>
							<div>
								<p className='text-gray-800 font-semibold'>Value</p>
								<p className='text-gray-600'>{coupon?.value}</p>
							</div>
							<div>
								<p className='text-gray-800 font-semibold'>Uses Left</p>
								<p className='text-gray-600'>{coupon?.usesLeft}</p>
							</div>
							<div>
								<p className='text-gray-800 font-semibold'>Expire</p>
								<p className='text-gray-600'>{coupon?.expire}</p>
							</div>
							<div>
								<p className='text-gray-800 font-semibold'>Status</p>
								{coupon?.status ? (
									<Check size={16} className='text-green-500' />
								) : (
									<X size={16} className='text-red-500' />
								)}
							</div>
						</div>
					</div>
				))}

				{mainCategory?.length > itemsPerPage && (
					<div className='mt-6'>
						<ProductPagination
							totalItems={mainCategory?.length}
							itemsPerPage={itemsPerPage}
							currentPage={currentPage}
							onPageChange={setCurrentPage}
						/>
					</div>
				)}
			</div>
		</div>
	);
};

export default CouponsTable;
