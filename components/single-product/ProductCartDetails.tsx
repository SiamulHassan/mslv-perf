'use client';
import React, { JSX, useState } from 'react';

import { IoCartOutline } from 'react-icons/io5';
import { TbShoppingBagPlus } from 'react-icons/tb';
import { Flex } from '../reusables';
import { colors, sizes } from '@/app/api/fakeApi/productCartDetails';

type Props = {};

const ProductCartDetails = (props: Props) => {
	const [selectedSize, setSelectedSize] = useState<string>('M');
	const [selectedColor, setSelectedColor] = useState<string>('black');
	const [quantity, setQuantity] = useState<number>(2);

	const handleQuantityChange = (change: number): void => {
		const newQuantity = quantity + change;
		if (newQuantity >= 1) {
			setQuantity(newQuantity);
		}
	};

	const handleSizeSelect = (size: string): void => {
		setSelectedSize(size);
	};

	const handleColorSelect = (color: string): void => {
		setSelectedColor(color);
	};
	const renderStars = (rating: number): JSX.Element[] => {
		return Array.from({ length: 5 }, (_, index) => (
			<svg
				key={index}
				className={`w-4 h-4 ${
					index < rating ? 'text-orange-600' : 'text-gray-400'
				}`}
				fill='currentColor'
				viewBox='0 0 20 20'
			>
				<path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
			</svg>
		));
	};

	return (
		<section className='font-primary'>
			<h1 className='text-2xl'>Organic Ringspun Combed Compact Cotton</h1>

			{/* Price and Rating Section */}
			<Flex className='flex-col sm:flex-row sm:items-center my-4 '>
				<Flex className='items-center gap-2 sm:border-r sm:pr-5 border-[#00000044]'>
					<span className='text-base text-[#00000066] line-through'>৳750</span>
					<span className='text-xl font-bold text-gray-900'>৳500</span>
				</Flex>
				<Flex className='items-center gap-4 text-sm text-black sm:border-r sm:px-5 border-[#00000044]'>
					<Flex className='items-center gap-1'>
						<span className='font-medium'>Rating:</span>
						<Flex className='items-center gap-1'>
							{renderStars(4)}
							<span className='ml-1 text-[#00000066]'>(150)</span>
						</Flex>
					</Flex>
				</Flex>
				<Flex className='items-center gap-1 sm:border-r sm:px-5 border-[#00000044]'>
					<span className='font-medium text-black'>Views:</span>
					<span className='text-[#00000066]'>3004</span>
				</Flex>
			</Flex>

			{/* Size Selection */}
			<div className='mb-6'>
				<Flex className='gap-2 items-center'>
					<h6 className='text-2xl text-[#00000099] relative'>
						<span className='text-red-600 absolute top-[-10px]'>*</span> Size:
					</h6>
					{sizes.map(size => (
						<button
							key={size.id}
							onClick={() => handleSizeSelect(size.value)}
							className={`px-2 py-1 text-sm font-semibold border-2 rounded-sm duration-200 cursor-pointer ${
								selectedSize === size.value
									? 'bg-[#00000066] text-white border-transparent'
									: 'text-gray-700 border-[#00000066] hover:border-gray-400'
							}`}
						>
							{size.value}
						</button>
					))}
				</Flex>
			</div>

			{/* Color Selection */}
			<div className='mb-6'>
				<Flex className='gap-2 items-center'>
					<h6 className='text-2xl text-[#00000099] relative'> Color: </h6>
					{colors.map(color => (
						<button
							key={color.id}
							onClick={() => handleColorSelect(color.name)}
							className={`w-4 h-4 rounded-full border-2 transition-all duration-200 cursor-pointer ${
								selectedColor === color.name
									? 'border-gray-800 scale-105 shadow-lg'
									: 'border-gray-300 hover:border-gray-400'
							} ${color.hex === '#FFFFFF' ? 'shadow-inner' : ''}`}
							style={{ backgroundColor: color.hex }}
							title={color.name}
						/>
					))}
				</Flex>
			</div>

			{/* Quantity and Action Buttons */}
			<Flex className='flex-col sm:flex-row items-start sm:items-center gap-4 mb-6'>
				{/* Quantity Selector */}
				<Flex className='items-center border-2 border-gray-300 rounded-xl relative'>
					<span className='text-red-600 absolute text-2xl top-[-20px]'>*</span>
					<button
						onClick={() => handleQuantityChange(-1)}
						className='px-3 text-gray-600 hover:bg-gray-100 transition-colors'
						disabled={quantity <= 1}
					>
						−
					</button>
					<span className='px-4 py-2 font-semibold min-w-[50px] text-center'>
						{quantity}
					</span>
					<button
						onClick={() => handleQuantityChange(1)}
						className='px-3 text-gray-600 hover:bg-gray-100 transition-colors'
					>
						+
					</button>
				</Flex>

				{/* Buy Now Button */}
				<button className='textg-base flex items-center gap-2 bg-black text-white px-6 py-2 rounded-lg hover:bg-[#000000cb] transition-colors font-medium cursor-pointer duration-200'>
					<IoCartOutline className='text-xl' />
					Buy Now
				</button>

				{/* Add to Cart Button */}
				<button className='textg-base flex items-center gap-2 bg-[#00d0b0] text-white px-6 py-2 rounded-lg hover:bg-[#00a78e] transition-colors font-medium cursor-pointer duration-200'>
					<TbShoppingBagPlus className='text-xl' />
					Add to cart
				</button>
			</Flex>

			{/* Product Information */}
			<Flex className='flex-col sm:flex-row border-t-2 border-[#00000088] pt-6'>
				<Flex className='items-center gap-1 sm:pr-5 sm:border-r border-[#00000044]'>
					<span className='text-gray-600'>Product Code:</span>
					<div className='font-medium'>1001</div>
				</Flex>
				<Flex className='items-center gap-1 sm:px-5  sm:border-r border-[#00000044]'>
					<span className='text-gray-600'>Stock:</span>
					<div className={`font-medium text-green-600`}>Available</div>
				</Flex>
				<Flex className='items-center gap-1 sm:px-5  sm:border-r border-[#00000044]'>
					<span className='text-gray-600'>Purchase:</span>
					<div className='font-medium'>102</div>
				</Flex>
			</Flex>

			<img src='/locals/mockupCartPage.png' alt='mockimage' className='mt-10' />
		</section>
	);
};

export default ProductCartDetails;
