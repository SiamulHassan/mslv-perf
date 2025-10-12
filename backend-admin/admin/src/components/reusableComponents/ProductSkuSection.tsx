'use client';

import { useGetAllQuery } from '@/app/store/services/commonApi';

type Props = {
	productForm: {
		costPrice?: any;
		productCode: string;
		producStock: number;
		gender: string;
	};
	setProductForm: React.Dispatch<React.SetStateAction<any>>;
};

export default function ProductSkuSection({
	productForm,
	setProductForm,
}: any) {
	const { data } = useGetAllQuery({ path: 'product-codes' });
	console.log('codes data:::::', data);
	return (
		<div className='space-y-3'>
			<div className='space-y-3'>
				<label className='block text-sm text-primaryTextColor'>
					Product Code
				</label>
				<select
					onChange={(e?: any) =>
						setProductForm((prev: any) => ({
							...prev,
							categoryId: e.target.value,
						}))
					}
					className={`w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor`}
				>
					<option>Select...</option>

					{data?.codes?.doc?.map((item: any, index: number) => (
						<option key={index} value={item.code}>
							{item.code}
						</option>
					))}
				</select>
				{/* <input
					type='text'
					value={productForm.productCode}
					onChange={e =>
						setProductForm({ ...productForm, productCode: e.target.value })
					}
					className='w-full border-2 border-commonBorderColor rounded-lg  p-2 text-primaryTextColor'
				/> */}
			</div>
			<div className='space-y-3'>
				<label className='block text-sm text-gray-700'>Product Stock</label>
				<input
					value={productForm.producStock}
					type='number'
					onChange={e =>
						setProductForm({ ...productForm, producStock: e.target.value })
					}
					className='w-full border-2 border-commonBorderColor rounded-lg  p-2 text-primaryTextColor'
				/>
			</div>
			<div className='space-y-3'>
				<label className='block text-sm text-gray-700'>Gender</label>
				<input
					type='text'
					value={productForm.gender}
					onChange={e =>
						setProductForm({ ...productForm, gender: e.target.value })
					}
					className='w-full border-2 border-commonBorderColor rounded-lg  p-2 text-primaryTextColor'
				/>
			</div>
		</div>
	);
}
