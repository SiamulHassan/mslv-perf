'use client';

import { useEffect } from 'react';

import {
	useDeleteByIdMutation,
	useGetAllQuery,
	usePostMutation,
} from '@/app/store/services/commonApi';
import { Bounce, toast } from 'react-toastify';
import { InventoryCategoryTable } from '../reusableComponents';
import { Square, Trash2 } from 'lucide-react';
import CodeTable from './CodeTable';

// ✅ Product type
export type Product = {
	id: string;
	category: string;
	subCategory: string;
	qty: number;
	price: string;
	date: string;
};

const ProductCodeTable = () => {
	const [trigger, result] = usePostMutation();
	const { data } = useGetAllQuery({
		path: 'product-codes',
		limit: 10,
	});
	const productCode = data?.codes;

	const [deleteCode, deleteResult] = useDeleteByIdMutation();
	const handleGeneration = () => {
		trigger({
			path: 'product-codes',
			body: '',
		});
	};
	const handleDelete = (id: string) => {
		try {
			const res = deleteCode({ path: 'product-codes', id: id });
			console.log(res);
			if (res) {
				toast.success('Category Deleted Successfully', {
					position: 'top-right',
					autoClose: 1000,
					progress: undefined,
					theme: 'dark',
					transition: Bounce,
				});
			}
		} catch (error) {
			console.log(error);
		}
	};
	useEffect(() => {
		if (result.isSuccess) {
			toast.success('Code successfully generated');
		}
		if (result.isError) {
			toast.error('Faild to generate code');
		}
	}, [result]);
	useEffect(() => {
		if (deleteResult.isSuccess) {
			toast.success('Code deleted');
		}
	}, [deleteResult]);
	return (
		<div className='mx-auto mt-4'>
			{/* ✅ Desktop / Tablet Table View */}
			<div className='hidden md:block bg-box rounded-2xl shadow p-4'>
				<div className='flex justify-end mb-4'>
					{/* Left controls */}
					<div className='flex flex-wrap gap-2 items-center'>
						<button
							className='border-2 bg-[#f0f0ef] border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer'
							onClick={handleGeneration}
						>
							Generate Code
						</button>
					</div>
				</div>
				{/* Table */}
				<CodeTable
					items={productCode?.doc}
					category={true}
					// handleEdit={handleEdit}
					handleDelete={handleDelete}
				/>
			</div>

			{/* ✅ Mobile Card Layout */}
			<div className='md:hidden'>
				{/* Controls */}
				{/* Cards */}
				<div className='grid grid-cols-1 gap-4 p-4'>
					{productCode?.doc?.map((codes: any, index: number) => (
						<div key={index} className='bg-box rounded-2xl shadow p-4'>
							<div className='flex items-center justify-between border-b border-commonBorderColor pb-2 mb-3'>
								<span className='font-semibold text-primaryTextColor flex items-center gap-2'>
									<Square size={16} className='text-gray-400' />
									{codes?.code}
								</span>
								<div className='flex gap-2'>
									<Trash2
										size={14}
										onClick={() => handleDelete(codes.id)}
										className='text-cancelColor cursor-pointer'
									/>
								</div>
							</div>

							<div className='grid grid-cols-2 gap-x-6 gap-y-3 text-sm'>
								<p className='text-primaryTextColor font-semibold'>
									Created At
								</p>
								<p className='text-gray-600 justify-self-end'>
									{codes?.createdAt.slice(0, 10)}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default ProductCodeTable;
