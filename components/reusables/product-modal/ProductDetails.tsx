'use client';
import React, { JSX, useEffect, useState } from 'react';
import {
	Buttons,
	ColorSelection,
	PriceRating,
	ProductInfo,
	SizeSelection,
} from './index';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/CartSlice';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

type Props = {
	id?: string;
	name: string;
	discount?: number;
	regularPrice?: number;
	sellPrice?: number;
	ratingAverage?: number;
	ratingCount?: number;
	images: string[];
	setIsOpen?: any;
	categoryId?: string;
	size?: string[];
	color?: string[];
	sizeChart?: any;
};

const ProductDetails = ({
	id,
	name,
	discount,
	regularPrice,
	sellPrice,
	images,
	setIsOpen,
	categoryId,
	ratingAverage = 0,
	ratingCount = 0,
	size = [],
	color = [],
	sizeChart = {},
}: Props) => {
	const dispatch = useDispatch();
	const router = useRouter();

	// ✅ Default select first available size & color dynamically
	const [selectedSize, setSelectedSize] = useState<string | null>(null);
	const [selectedColor, setSelectedColor] = useState<string | null>(null);
	const [quantity, setQuantity] = useState<number>(1);

	useEffect(() => {
		if (size.length > 0) setSelectedSize(size[0]);
		if (color.length > 0) setSelectedColor(color[0]);
	}, [size, color]);

	const handleQuantityChange = (change: number): void => {
		const newQuantity = quantity + change;
		if (newQuantity >= 1) setQuantity(newQuantity);
	};

	const handleAddToCart = () => {
		dispatch(
			addToCart({
				id: id ?? '',
				name,
				size: [selectedSize ?? 'M'],
				color: [selectedColor ?? '#000'],
				qty: quantity,
				price: sellPrice ?? regularPrice ?? 0,
				img: images?.[0],
				categoryId,
			})
		);

		setIsOpen?.(false);
		toast.success(`${name} added to cart`, { autoClose: 1000, theme: 'dark' });
	};

	const handleBuyNow = () => {
		dispatch(
			addToCart({
				id: id ?? '',
				name,
				size: [selectedSize ?? 'M'],
				color: [selectedColor ?? '#000'],
				qty: quantity,
				price: sellPrice ?? regularPrice ?? 0,
				img: images?.[0],
				categoryId,
			})
		);
		router.push('/checkout');
	};

	const handleSizeSelect = (s: string): void => setSelectedSize(s);
	const handleColorSelect = (c: string): void => setSelectedColor(c);

	const renderStars = (rating: number): JSX.Element[] =>
		Array.from({ length: 5 }, (_, index) => (
			<svg
				key={index}
				className={`w-4 h-4 ${
					index < Math.round(rating) ? 'text-orange-500' : 'text-gray-300'
				}`}
				fill='currentColor'
				viewBox='0 0 20 20'
			>
				<path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
			</svg>
		));

	return (
		<section className='font-primary w-full'>
			<h1 className='text-2xl font-semibold'>{name}</h1>

			{/* ✅ Dynamic Price & Rating */}
			<PriceRating
				renderStars={renderStars}
				regularPrice={regularPrice}
				sellPrice={sellPrice}
				discount={discount}
				ratingAverage={ratingAverage}
				ratingCount={ratingCount}
			/>

			{/* ✅ Dynamic Size & Color Selection */}
			{size.length > 0 && (
				<SizeSelection
					sizes={size}
					handleSizeSelect={handleSizeSelect}
					selectedSize={selectedSize}
				/>
			)}

			{color.length > 0 && (
				<ColorSelection
					colors={color}
					handleColorSelect={handleColorSelect}
					selectedColor={selectedColor}
				/>
			)}

			{/* Quantity & Actions */}
			<Buttons
				handleQuantityChange={handleQuantityChange}
				handleAddToCart={handleAddToCart}
				handleBuyNow={handleBuyNow}
				quantity={quantity}
			/>

			{/* Extra Info */}
			<ProductInfo />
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
						{Object.entries(sizeChart ?? {}).map(([size, values], index) => {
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
						})}
					</tbody>
				</table>
			</div>
		</section>
	);
};

export default ProductDetails;

// 'use client';
// import React, { JSX, useState } from 'react';
// import { colors, sizes } from '@/app/api/fakeApi/productCartDetails';

// import {
// 	Buttons,
// 	ColorSelection,
// 	PriceRating,
// 	ProductInfo,
// 	SizeSelection,
// } from './index';
// import { useDispatch } from 'react-redux';
// import { addToCart } from '@/store/slices/CartSlice';
// import { useRouter } from 'next/navigation';
// import { toast } from 'react-toastify';

// type Props = {
// 	id?: string;
// 	name: string;
// 	discount?: number;
// 	regularPrice?: number;
// 	sellPrice?: number;
// 	rating?: number;
// 	images: any;
// 	setIsOpen?: any;
// 	categoryId?: string;
// 	ratingAverage?: any;
// 	ratingCount?: any;
// 	size?: any;
// 	color?: any;
// };

// const ProductDetails = ({
// 	id,
// 	name,
// 	discount,
// 	regularPrice,
// 	sellPrice,
// 	rating,
// 	images,
// 	setIsOpen,
// 	categoryId,
// 	ratingAverage,
// 	ratingCount,
// 	size,
// 	color,
// }: Props) => {
// 	const dispatch = useDispatch();
// 	const router = useRouter();
// 	const [selectedSize, setSelectedSize] = useState<any>(size ? size : ['M']);
// 	const [selectedColor, setSelectedColor] = useState<any>(
// 		color ? color : ['black']
// 	);
// 	const [quantity, setQuantity] = useState<number>(1);

// 	const handleQuantityChange = (change: number): void => {
// 		const newQuantity = quantity + change;
// 		if (newQuantity >= 1) {
// 			setQuantity(newQuantity);
// 		}
// 	};

// 	const handleAddToCart = () => {
// 		dispatch(
// 			addToCart({
// 				id: id ?? '',
// 				name,
// 				size: selectedSize,
// 				color: selectedColor,
// 				qty: quantity,
// 				price: regularPrice ?? 0,
// 				img: images,
// 				categoryId: categoryId,
// 			})
// 		);

// 		setIsOpen(false);
// 		toast.success(`${name} Added To Cart`, {
// 			autoClose: 1000,
// 			theme: 'dark',
// 		});
// 	};

// 	const handleBuyNow = () => {
// 		dispatch(
// 			addToCart({
// 				id: id ?? '',
// 				name,
// 				size: size ? size : ['M'],
// 				color: color ? color : ['black'],
// 				qty: 1,
// 				price: sellPrice ?? regularPrice ?? 0,
// 				img: images?.[0],
// 				categoryId,
// 			})
// 		);
// 		router.push('/checkout');
// 	};
// 	// const handleBuyNow = () => {
// 	// 	dispatch(
// 	// 		addToCart({
// 	// 			id: id ?? '',
// 	// 			name,
// 	// 			size: ['M'],
// 	// 			color: ['black'],
// 	// 			qty: 1,
// 	// 			price: regularPrice ?? 0,
// 	// 			img: images,
// 	// 			categoryId: categoryId,
// 	// 		})
// 	// 	);

// 	// 	router.push('/checkout');
// 	// };

// 	const handleSizeSelect = (size: string): void => {
// 		setSelectedSize(size);
// 	};

// 	const handleColorSelect = (color: string): void => {
// 		setSelectedColor(color);
// 	};
// 	const renderStars = (rating: number): JSX.Element[] => {
// 		return Array.from({ length: 5 }, (_, index) => (
// 			<svg
// 				key={index}
// 				className={`w-4 h-4 ${
// 					index < rating ? 'text-orange-600' : 'text-gray-400'
// 				}`}
// 				fill='currentColor'
// 				viewBox='0 0 20 20'
// 			>
// 				<path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
// 			</svg>
// 		));
// 	};

// 	return (
// 		<section className='font-primary w-full'>
// 			<h1 className='text-2xl'>{name}</h1>

// 			{/* Price and Rating Section */}
// 			<PriceRating
// 				renderStars={renderStars}
// 				regularPrice={regularPrice}
// 				sellPrice={sellPrice}
// 				discount={discount}
// 				rating={rating}
// 			/>

// 			{/* Size Selection */}
// 			<SizeSelection
// 				sizes={sizes}
// 				handleSizeSelect={handleSizeSelect}
// 				selectedSize={selectedSize}
// 			/>

// 			{/* Color Selection */}
// 			<ColorSelection
// 				colors={colors}
// 				handleColorSelect={handleColorSelect}
// 				selectedColor={selectedColor}
// 			/>

// 			{/* Quantity and Action Buttons */}
// 			<Buttons
// 				handleQuantityChange={handleQuantityChange}
// 				handleAddToCart={handleAddToCart}
// 				handleBuyNow={handleBuyNow}
// 				quantity={quantity}
// 			/>

// 			{/* Product Information */}
// 			<ProductInfo />

// 			<img src='/locals/mockupCartPage.png' alt='mockimage' className='mt-10' />
// 		</section>
// 	);
// };

// export default ProductDetails;
