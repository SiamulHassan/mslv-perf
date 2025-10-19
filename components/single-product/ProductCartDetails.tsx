'use client';
import React, { JSX, use, useEffect, useState } from 'react';

import { IoCartOutline } from 'react-icons/io5';
import { TbShoppingBagPlus } from 'react-icons/tb';
import { Flex } from '../reusables';
// import { colors, sizes } from '@/app/api/fakeApi/productCartDetails';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/CartSlice';
import { Bounce, toast } from 'react-toastify';
import { useGetAllQuery } from '@/store/services/commonApi';
import { useRouter } from 'next/navigation';

const ProductCartDetails = ({ data }: any) => {
	const router = useRouter();
	// const { data: sizes, isLoading: sizesLoading } = useGetAllQuery({
	// 	path: 'products/product-sizes',
	// });
	// const { data: colors, isLoading: colorsLoading } = useGetAllQuery({
	// 	path: 'products/product-colors',
	// });
	// console.log('data of pro::', data);
	const [selectedSize, setSelectedSize] = useState<any>(null);
	const [selectedColor, setSelectedColor] = useState<any>(null);
	const [quantity, setQuantity] = useState<number>(1);
	const dispatch = useDispatch();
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

	const handleAddToCart = (e: any) => {
		e.preventDefault();

		dispatch(
			addToCart({
				id: data?.id ?? '',
				name: data?.name,
				size: selectedSize,
				color: selectedColor,
				qty: quantity,
				price: data?.regularPrice ?? 0,
				img: data?.images,
				categoryId: data?.categoryId ?? '',
			})
		);

		toast.success('Added To Cart', {
			position: 'top-right',
			autoClose: 1000,
			hideProgressBar: false,
			closeOnClick: false,
			pauseOnHover: true,
			draggable: true,
			progress: undefined,
			theme: 'dark',
			transition: Bounce,
		});
	};

	const handleBuyNow = () => {
		dispatch(
			addToCart({
				id: data?.id ?? '',
				name: data?.name,
				size: selectedSize,
				color: selectedColor,
				qty: quantity,
				price: data?.regularPrice ?? 0,
				img: data?.images,
				categoryId: data?.categoryId ?? '',
			})
		);
		router.push('/checkout');
	};
	// const renderStars = (rating: number): JSX.Element[] => {
	// 	return Array.from({ length: 5 }, (_, index) => (
	// 		<svg
	// 			key={index}
	// 			className={`w-4 h-4 ${
	// 				index < rating ? 'text-orange-600' : 'text-gray-400'
	// 			}`}
	// 			fill='currentColor'
	// 			viewBox='0 0 20 20'
	// 		>
	// 			<path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
	// 		</svg>
	// 	));
	// };

	// Set default value once data is loaded
	useEffect(() => {
		if (data?.size && data?.size?.length > 0) {
			setSelectedSize(data?.size[0]);
		}
		if (data?.color && data?.color?.length > 0) {
			setSelectedColor(data?.color[0]);
		}
	}, [data?.size, data?.color]);

	return (
		<section className='font-primary'>
			<h1 className='text-2xl'>{data?.name}</h1>

			{/* Price and Rating Section */}
			<Flex className='flex-col sm:flex-row sm:items-center my-4 '>
				<Flex className='items-center gap-2 sm:border-r sm:pr-5 border-[#00000044]'>
					<span className='text-base text-[#00000066] line-through'>
						৳{data?.sellPrice}
					</span>
					<span className='text-xl font-bold text-gray-900'>
						৳{data?.regularPrice}
					</span>
				</Flex>
				<Flex className='items-center gap-4 text-sm text-black sm:border-r sm:px-5 border-[#00000044]'>
					<Flex className='items-center gap-1'>
						<span className='font-medium'>Rating:</span>
						<Flex className='items-center gap-1'>
							<div className='flex items-center gap-2'>
								<div className='text-rating'>
									{'★'.repeat(Math.round(data?.ratingAverage || 0))}{' '}
									<span className='text-textGray'>
										{'★'.repeat(5 - Math.round(data?.ratingAverage || 0))}
									</span>
								</div>
								<span className='text-sm text-textGray'>
									{/* {data?.ratingAverage ?? '0'} (
									{data?.ratingCount ?? 0}) */}
									{data?.ratingAverage?.toFixed?.(2) ?? '0.00'} (
									{data?.ratingCount ?? 0})
								</span>
							</div>
							{/* {renderStars(4)} */}
							{/* <span className='ml-1 text-[#00000066]'>(150)</span> */}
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
					{data?.size?.map((sizeVal: any, index: number) => (
						<button
							key={index}
							onClick={() => handleSizeSelect(sizeVal)}
							className={`px-2 py-1 text-sm font-semibold border-2 rounded-sm duration-200 cursor-pointer ${
								selectedSize === sizeVal
									? 'bg-[#00000066] text-white border-transparent'
									: 'text-gray-700 border-[#00000066] hover:border-gray-400'
							}`}
						>
							{sizeVal}
						</button>
					))}
				</Flex>
			</div>

			{/* Color Selection */}
			<div className='mb-6'>
				<Flex className='gap-2 items-center'>
					<h6 className='text-2xl text-[#00000099] relative'> Color: </h6>
					{data?.color?.map((colorVal: any, index: number) => (
						<button
							key={index}
							onClick={() => handleColorSelect(colorVal)}
							className={`w-4 h-4 rounded border-2 transition-all duration-200 cursor-pointer ${
								selectedColor === colorVal
									? 'border-gray-800 scale-105 shadow-lg'
									: 'border-gray-300 hover:border-gray-400'
							} ${colorVal === '#FFFFFF' ? 'shadow-inner' : ''}`}
							style={{ backgroundColor: colorVal }}
							title={colorVal}
						/>
					))}
				</Flex>
			</div>

			{/* Quantity and Action Buttons */}
			<Flex className='flex-col sm:flex-row items-start sm:items-center gap-4 mb-6'>
				{/* Quantity Selector */}
				<Flex className='items-center border-2 border-gray-300 rounded-sm relative'>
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
				<button
					onClick={handleBuyNow}
					className='text-base flex items-center gap-2 bg-[#00d0b0] text-white px-6 py-2 hover:bg-[#00a78e] transition-colors font-medium cursor-pointer duration-200'
				>
					<IoCartOutline className='text-xl' />
					Buy Now
				</button>

				{/* Add to Cart Button */}
				<button
					onClick={handleAddToCart}
					className='text-base flex items-center gap-2 bg-[#00d0b0] text-white px-6 py-2 hover:bg-[#00a78e] transition-colors font-medium cursor-pointer duration-200'
				>
					<TbShoppingBagPlus className='text-xl' />
					Add to cart
				</button>
			</Flex>

			{/* Product Information */}
			<Flex className='flex-col sm:flex-row border-t-2 border-[#00000088] pt-6'>
				<Flex className='items-center gap-1 sm:pr-5 sm:border-r border-[#00000044]'>
					<span className='text-gray-600'>Product Code:</span>
					<div className='font-medium'>{data?.productCode}</div>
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

			<div className='overflow-x-auto mt-6'>
				<table className='min-w-full border border-gray-200 text-sm text-center'>
					<thead>
						<tr className='bg-gray-100'>
							<th
								colSpan={4}
								className='px-4 py-2 font-semibold text-gray-700 border-b'
							>
								Size Chart <br />
								<span className='text-xs font-normal text-gray-500'>
									(All are size in Cm)
								</span>
							</th>
						</tr>
						<tr className='bg-gray-50 text-gray-700'>
							<th className='px-4 py-2 border'>Size</th>
							<th className='px-4 py-2 border'>Chest</th>
							<th className='px-4 py-2 border'>Length</th>
							<th className='px-4 py-2 border'>Sleeve</th>
						</tr>
					</thead>
					<tbody className='text-gray-600'>
						{Object.entries(data?.sizeChart ?? {}).map(
							([size, values], index) => {
								const { chest, length, sleeve } = values as {
									chest: number | string;
									length: number | string;
									sleeve: number | string;
								};
								return (
									<tr
										key={size}
										className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
									>
										<td className='border px-4 py-2 font-medium'>{size}</td>
										<td className='border px-4 py-2'>{chest}</td>
										<td className='border px-4 py-2'>{length}</td>
										<td className='border px-4 py-2'>{sleeve}</td>
									</tr>
								);
							}
						)}
					</tbody>
				</table>
			</div>
		</section>
	);
};

export default ProductCartDetails;
