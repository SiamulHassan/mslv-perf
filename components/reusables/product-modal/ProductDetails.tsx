'use client';
import React, { JSX, useState } from 'react';
import { colors, sizes } from '@/app/api/fakeApi/productCartDetails';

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
	rating?: number;
	images: any;
	setIsOpen?: any;
	categoryId?: string;
}

const ProductDetails = ({ id, name, discount, regularPrice, sellPrice, rating, images, setIsOpen, categoryId }: Props) => {
	const dispatch = useDispatch();
	const router = useRouter();
	const [selectedSize, setSelectedSize] = useState<any>(['M']);
	const [selectedColor, setSelectedColor] = useState<any>(['black']);
	const [quantity, setQuantity] = useState<number>(1);

	const handleQuantityChange = (change: number): void => {
		const newQuantity = quantity + change;
		if (newQuantity >= 1) {
			setQuantity(newQuantity);
		}
	};

	const handleAddToCart = () => {
		dispatch(
			addToCart({
				id: id ?? "",
				name,
				size: selectedSize,
				color: selectedColor,
				qty: quantity,
				price: regularPrice ?? 0,
				img: images,
				categoryId: categoryId
			})
		);

		setIsOpen(false);
		toast.success(`${name} Added To Cart`, {
			autoClose: 1000,
			theme: "dark"
		})
	};

	const handleBuyNow = () => {
		dispatch(
			addToCart({
				id: id ?? "",
				name,
				size: ["M"],
				color: ['black'],
				qty: 1,
				price: regularPrice ?? 0,
				img: images,
				categoryId: categoryId
			})
		)

		router.push('/checkout')
	}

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
				className={`w-4 h-4 ${index < rating ? 'text-orange-600' : 'text-gray-400'
					}`}
				fill='currentColor'
				viewBox='0 0 20 20'
			>
				<path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
			</svg>
		));
	};

	return (
		<section className='font-primary w-full'>
			<h1 className='text-2xl'>{name}</h1>

			{/* Price and Rating Section */}
			<PriceRating renderStars={renderStars} regularPrice={regularPrice} sellPrice={sellPrice} discount={discount} rating={rating} />

			{/* Size Selection */}
			<SizeSelection
				sizes={sizes}
				handleSizeSelect={handleSizeSelect}
				selectedSize={selectedSize}
			/>

			{/* Color Selection */}
			<ColorSelection
				colors={colors}
				handleColorSelect={handleColorSelect}
				selectedColor={selectedColor}
			/>

			{/* Quantity and Action Buttons */}
			<Buttons
				handleQuantityChange={handleQuantityChange}
				handleAddToCart={handleAddToCart}
				handleBuyNow={handleBuyNow}
				quantity={quantity}
			/>

			{/* Product Information */}
			<ProductInfo />

			<img src='/locals/mockupCartPage.png' alt='mockimage' className='mt-10' />
		</section>
	);
};

export default ProductDetails;
