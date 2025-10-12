'use client';
import { useState } from 'react';

type Props = {
	productForm: {
		costPrice?: any;
		regularPrice: number;
		sellPrice: number;
		size: string[];
		color: string[];
	};
	setProductForm: React.Dispatch<React.SetStateAction<any>>;
};

export default function ProductDetailsSection({
	productForm,
	setProductForm,
}: any) {
	const [colorInput, setColorInput] = useState('');

	const addColor = () => {
		const trimmed = colorInput.trim();
		if (trimmed && !productForm.color.includes(trimmed)) {
			setProductForm({
				...productForm,
				color: [...productForm.color, trimmed],
			});
			setColorInput(''); // clear input
		}
	};

	const removeColor = (color: string) => {
		setProductForm({
			...productForm,
			color: productForm.color.filter(c => c !== color),
		});
	};
	return (
		<div className='space-y-4 '>
			<div>
				<label className='block text-sm text-primaryTextColor mb-1'>
					Cost Price
				</label>
				<input
					type='number'
					value={productForm.costPrice}
					onChange={e =>
						setProductForm({ ...productForm, costPrice: e.target.value })
					}
					className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
				/>
			</div>
			<div>
				<label className='block text-sm text-primaryTextColor mb-1'>
					Regular Price
				</label>
				<input
					type='number'
					value={productForm.regularPrice}
					onChange={e =>
						setProductForm({ ...productForm, regularPrice: e.target.value })
					}
					className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
				/>
			</div>
			<div>
				<label className='block text-sm text-primaryTextColor mb-1'>
					Sales Price
				</label>
				<input
					type='number'
					value={productForm.sellPrice}
					onChange={e =>
						setProductForm({ ...productForm, sellPrice: e.target.value })
					}
					className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
				/>
			</div>
			<div>
				<label className='block text-sm text-gray-700 mb-1'>Size</label>
				<div className='flex gap-2'>
					{['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'].map(size => (
						<input
							key={size}
							type='text'
							value={size}
							readOnly
							onClick={() => {
								const newSizes = productForm.size.includes(size)
									? productForm.size.filter(s => s !== size) // remove if already selected
									: [...productForm.size, size]; // add if not selected
								setProductForm({ ...productForm, size: newSizes });
							}}
							className={`cursor-pointer w-14 border-2 rounded-lg p-2 text-center text-primaryTextColor outline-none ${
								productForm.size.includes(size)
									? 'border-black'
									: 'border-commonBorderColor'
							}`}
						/>
					))}
				</div>
			</div>
			<div>
				<label className='block text-sm text-gray-700 mb-1'>Color</label>
				<div className='flex gap-2'>
					<input
						type='text'
						value={colorInput}
						onChange={e => setColorInput(e.target.value)}
						onKeyDown={e => e.key === 'Enter' && addColor()} // add on Enter
						className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
					/>
					<button
						type='button'
						onClick={addColor}
						className='px-4 py-2 bg-commonBtnBg text-white rounded-lg'
					>
						Add
					</button>
				</div>
				<div className='flex flex-wrap gap-2 mt-2'>
					{productForm.color.map(c => (
						<div
							key={c}
							className='px-2 py-1 bg-gray-200 rounded flex items-center gap-2'
						>
							<span>{c}</span>
							<button
								type='button'
								onClick={() => removeColor(c)}
								className='text-cancelColor font-normal'
							>
								x
							</button>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
