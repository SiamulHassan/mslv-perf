import React from 'react';
import { ChevronDown } from 'lucide-react';
import ProductDescription from '@/components/add-product/ProductDescription';
import { ProductForm } from '@/lib/types/productTypes';

interface ProductNameSectionProps {
	productForm: ProductForm;
	setProductForm: React.Dispatch<React.SetStateAction<ProductForm>>;
}

const ProductNameSection: React.FC<ProductNameSectionProps> = ({
	productForm,
	setProductForm,
}) => {
	return (
		<div className='bg-box rounded-2xl p-4 md:p-5 flex flex-col gap-4 h-full shadow-sm border border-commonBorderColor'>
			{/* Header */}
			<div className='flex justify-between items-center'>
				<h2 className='text-lg font-semibold text-primaryTextColor'>Name</h2>
				<ChevronDown
					size={18}
					className='text-white bg-prtext-primaryTextColor w-4 h-4 rounded-full cursor-pointer'
				/>
			</div>

			{/* Product Name + Description */}
			<div className='border-2 border-gray-200 rounded-lg p-4 md:p-5 flex flex-col gap-4 h-full'>
				<div>
					<label className='block text-sm font-medium text-primaryTextColor mb-1'>
						Product Name
					</label>
					<input
						type='text'
						value={productForm?.name}
						onChange={e =>
							setProductForm(prev => ({
								...prev,
								name: e.target.value,
							}))
						}
						className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
						placeholder='Enter product name'
					/>
				</div>
				<div className='flex-1 flex flex-col'>
					<label className='block text-sm font-medium text-primaryTextColor mb-1'>
						Product Description
					</label>
					<ProductDescription
						productForm={productForm}
						setProductForm={setProductForm}
					/>
				</div>
			</div>
		</div>
	);
};

export default ProductNameSection;
