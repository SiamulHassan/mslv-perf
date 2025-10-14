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
	Download,
	Upload,
} from 'lucide-react';

import {
	useDeleteByIdMutation,
	useGetAllQuery,
} from '@/app/store/services/commonApi';
import { CategoryModal } from '../category-modal';
import { Bounce, toast } from 'react-toastify';
import { InventoryCategoryTable } from '../reusableComponents';

// ✅ Product type
export type Product = {
	id: string;
	category: string;
	subCategory: string;
	qty: number;
	price: string;
	date: string;
};

const CategoryTable = () => {
	const { data: categoryData } = useGetAllQuery({
		path: 'categories',
		// filters: { type: 'parent' },
	});

	const [showModal, setShowModal] = useState(false);
	const [categroyId, setCategoryId] = useState('');
	console.log(categoryData?.doc);
	const [trigger, result] = useDeleteByIdMutation();

	const handleEdit = (id: string) => {
		setCategoryId(id);
		setShowModal(true);
	};

	const handleDelete = (id: string) => {
		try {
			const res = trigger({ path: 'categories', id: id });
			console.log(res)
			if (res) {
				toast.success('Category Deleted Successfully', {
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
	};


	return (
		<div className='mx-auto mt-4'>
			{showModal && (
				<CategoryModal
					id={categroyId}
					showModal={showModal}
					setShowModal={setShowModal}
				/>
			)}
			{/* ✅ Desktop / Tablet Table View */}
			<div className='hidden md:block bg-box rounded-2xl shadow p-4'>
				<div className='flex justify-end mb-4'>
					{/* Left controls */}
					<div className='flex flex-wrap gap-2 items-center'>
						<button
							className='border-2 bg-[#f0f0ef] border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer'
							onClick={() => setShowModal(true)}
						>
							Add Category
						</button>
					</div>
				</div>
				{/* Table */}
				<InventoryCategoryTable
					items={categoryData?.doc}
					category={true}
					handleEdit={handleEdit}
					handleDelete={handleDelete} />
			</div>

			{/* ✅ Mobile Card Layout */}
			<div className='md:hidden'>
				{/* Controls */}

				{/* Cards */}
				<div className='grid grid-cols-1 gap-4 p-4'>
					{categoryData?.categories?.map((category: any) => (
						<div key={category.id} className='bg-box rounded-2xl shadow p-4'>
							<div className='flex items-center justify-between border-b border-commonBorderColor pb-2 mb-3'>
								<span className='font-semibold text-primaryTextColor flex items-center gap-2'>
									<Square size={16} className='text-gray-400' />
									{category.name}
								</span>
								<div className='flex gap-2'>
									<Edit size={14} onClick={() => handleEdit(category.id)} className='text-editColor cursor-pointer' />
									<Trash2 size={14} onClick={() => handleDelete(category.id)} className='text-cancelColor cursor-pointer' />
								</div>
							</div>

							<div className='grid grid-cols-2 gap-x-6 gap-y-3 text-sm'>
								<p className='text-primaryTextColor font-semibold'>Created At</p>
								<p className='text-gray-600 justify-self-end'>
									{category?.createdAt.slice(0, 10)}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default CategoryTable;
