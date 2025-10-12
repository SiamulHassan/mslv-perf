'use client';

import { Option, Plus } from 'lucide-react';
import { useState } from 'react';
import { useGetCategoryQuery } from '@/app/store/services/commonApi';
import { CategoryModal } from '../category-modal';

type Props = {
	productForm: {
		categoryId: string;
		subCategoryId?: string;
	};
	id?: any;
	setProductForm: React.Dispatch<React.SetStateAction<any>>;
};

export default function AllCategorySection({
	productForm,
	setProductForm,
	id
}: Props) {
	console.log(productForm)
	console.log(setProductForm)
	const [showModal, setShowModal] = useState(false);
	const { data } = useGetCategoryQuery({ type: 'parent' });
	console.log(data?.doc);
	const filltered = data?.doc?.find(
		(item: any) => item.id === productForm.categoryId
	);
// console.log(filltered)
	return (
		<div className='space-y-3'>
			<div className='space-y-3'>
				<label className='block text-primaryTextColor text-sm '>Category</label>
				<select
					onChange={(e?: any) =>
						setProductForm((prev: any) => ({
							...prev,
							categoryId: e.target.value,
						}))
					}
					className={`w-full border-2 border-commonBorderColor rounded-lg p-2 ${
						productForm.categoryId ? 'text-primaryTextColor' : 'text-gray-400'
					}`}
				>

					{
						!id && (
							<option>Select...</option>
						)
					}
					{
						id && (
							filltered?.name &&
							<option key={filltered.id} value={filltered.id}>
								{filltered.name}
							</option>
						)
					}
					{
						!id && (
							data?.doc?.map((item: any) => (
								<option key={item.id} value={item.id}>
									{item.name}
								</option>
							))
						)
					}
				</select>
			</div>
			<div className='space-y-3'>
				<label className='block text-gray-700 text-sm '>Sub Category</label>
				<select
					value={productForm.subCategoryId || ''}
					onChange={(e?: any) =>
						setProductForm((prev: any) => ({
							...prev,
							subCategoryId: e.target.value,
						}))
					}
					className={`w-full border-2 border-gray-200 rounded-lg p-2 ${
						productForm.subCategoryId ? 'text-primaryTextColor' : 'text-gray-400'
					}`}
				>
					<option>Select...</option>
					{filltered?.subcategories &&
						filltered.subcategories?.map((item: any) => (
							<option key={item.id} value={item.id}>
								{item.name}
							</option>
						))}
				</select>
			</div>
			<button
				onClick={(e: any) => {
					e.stopPropagation();
					setShowModal(true);
				}}
				className='btn cursor-pointer bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 px-3 py-3 text-sm font-medium text-white mt-3 rounded-full flex items-center gap-2'
			>
				<Plus size={16} className='text-white w-4 h-4 bg-black rounded-full' />
				Add Category
			</button>

			<CategoryModal
				// isOpen={isModalOpen}
				showModal={showModal}
				setShowModal={setShowModal}
				onClose={() => setShowModal(false)}
			/>
		</div>
	);
}
