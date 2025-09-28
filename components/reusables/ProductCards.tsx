'use client';
import React, { useState } from 'react';
import { BiHeart, BiStar } from 'react-icons/bi';
import CartButton from './CartButton';
import Flex from './Flex';
import { CgEye } from 'react-icons/cg';
import CartDiscountBadge from './CartDiscountBadge';
import Link from 'next/link';
import {
	Container,
	Modal,
	ProductModal,
	SecondaryHeading,
	SecondaryText,
} from './index';
import { ProductCartInfos, ProductCartTop } from '../single-product';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/CartSlice';
import { useRouter } from 'next/navigation';
import { toggleWishlist } from '@/store/slices/WishListslice';

type ProductCardProps = {
	name: string;
	id: string;
	images: any;
	discount?: number;
	rating: number;
	regularPrice: number;
	sellPrice?: number;
	categoryId: string;
};
const ProductCards = ({
	id,
	name,
	images,
	discount,
	rating,
	regularPrice,
	sellPrice,
	categoryId
}: ProductCardProps) => {
	const [isOpen, setIsOpen] = useState(false);

	const handleShowProductModal = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault(); // Prevent default navigation
		e.stopPropagation(); // Stop event bubbling
		setIsOpen(!isOpen);
	};

	const dispatch = useDispatch()
	const router = useRouter()

	const handleAddToCart = () => {
		dispatch(
			addToCart({
				id: id ?? "",
				name,
				size: ["M"],
				color: ["Black"],
				qty: 1,
				price: regularPrice ?? 0,
				img: images[0],
				categoryId: "" // Add appropriate categoryId if available
			})
		);

		setIsOpen(false);
	};

	const handleOrderNow = () => {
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

	const handleWishList = (e: any) => {
		e.preventDefault()
		e.stopPropagation()
		dispatch(
			toggleWishlist({
				id: id ?? "",
				name,
				size: ["M"],
				color: ['black'],
				price: regularPrice ?? 0,
				img: images,
				categoryId: categoryId
			})
		)
	}

	return (
		<>
			<div className='relative shadow-xl border border-[#DBDBDB] hover:ring-3 hover:ring-card-addToCartBtn duration-200 p-4 bg-white'>
				<Link href={`/products/${id}`}>
					{/* <div className=''> */}
					{/* Image & Discount */}
					<div className='relative'>
						{discount ? <CartDiscountBadge discount={discount} /> : null}

						<img
							src={images?.[0] ?? "/placeholder.png"}
							alt={name}
							className='w-full h-[300px] bg-gray-200 object-cover'
						/>
					</div>

					{/* Product Info */}
					<div className='px-4 pt-4 font-primary' title={name}>
						<SecondaryHeading className='text-center line-clamp-2 h-[54px] font-medium'>
							{name}
						</SecondaryHeading>

						{/* Rating */}
						<Flex className='justify-center items-center gap-[2px] text-yellow-500 text-sm my-4'>
							{Array.from({ length: 5 }).map((_, i) => (
								<BiStar
									key={i}
									size={24}
									className={
										i < Math.floor(rating) ? 'fill-yellow-500' : 'text-textGray'
									}
								/>
							))}
							<span className='text-textGray ml-2'>({rating?.toFixed(1)})</span>
						</Flex>

						{/* Price */}
						<Flex className='justify-center items-center gap-2 mb-4'>
							{regularPrice && (
								<SecondaryText className='font-semibold line-through text-textGray'>
									৳ {regularPrice?.toFixed(2)}
								</SecondaryText>
							)}
							<SecondaryHeading className='text-primaryText font-bold'>
								৳ {sellPrice?.toFixed(2)}
							</SecondaryHeading>
						</Flex>

						{/* </div> */}
					</div>
				</Link>

				<Flex className='absolute flex-col top-6 right-6 gap-2'>
					<button
						className='cursor-pointer hover:bg-[#ececec] duration-100 flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'
						onClick={handleWishList}
					>
						<BiHeart className='text-card-wishlistColor text-[16px]' />
					</button>

					<button
						className='cursor-pointer hover:bg-[#ececec] duration-100 flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'
						onClick={handleShowProductModal}
					>
						<CgEye className='text-card-quicviewColor text-[16px]' />
					</button>
				</Flex>
				{/* Buttons */}
				<Flex className='gap-4 justify-between px-4'>
					<CartButton
						buttonColor='bg-card-orderNowBtn hover:bg-card-addToCartBtn rounded-none'
						buttonName='Order Now'
						onClick={handleOrderNow}
					/>
					<CartButton
						buttonColor='bg-card-addToCartBtn hover:bg-card-orderNowBtn rounded-none'
						buttonName='Add to Cart'
						onClick={handleAddToCart}
					/>
				</Flex>
			</div>

			{/* Render Modal Outside Link */}
			{isOpen && (
				<Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
					<ProductModal
						id={id}
						name={name}
						images={images}
						discount={discount}
						regularPrice={regularPrice}
						sellPrice={sellPrice}
						rating={rating}
						setIsOpen={setIsOpen}
					/>
				</Modal>
			)}
		</>
	);
};

// const ProductCards = ({
// 	title,
// 	image,
// 	discount,
// 	rating,
// 	price,
// 	oldPrice,
// }: ProductCardProps) => {
// 	const [showProductModal, setShowProductModal] = useState(false);
// 	const handleShowProductModal = (e: any) => {
// 		e.preventDefault();
// 		e.stopPropagation();
// 		console.log('clicked');
// 		setShowProductModal(!showProductModal);
// 	};
// 	return (
// 		<Link href={`/products/ksi23230hg`}>
// 			<div className='p-4 bg-white rounded-xl shadow-xl border border-[#DBDBDB] hover:ring-3 hover:ring-card-addToCartBtn duration-200'>
// 				{/* Image & Discount */}
// 				<div className='relative'>
// 					{discount ? <CartDiscountBadge discount={discount} /> : null}
// 					<Flex className='absolute flex-col top-2 right-2 gap-2'>
// 						<button className='cursor-pointer flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'>
// 							<BiHeart className='text-card-wishlistColor text-[16px]' />
// 						</button>
// 						<button
// 							className='cursor-pointer flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'
// 							onClick={handleShowProductModal}
// 						>
// 							<CgEye className='text-card-quicviewColor text-[16px]' />
// 						</button>
// 					</Flex>
// 					<img
// 						src={image}
// 						alt={title}
// 						className='w-full h-[250px] bg-gray-200 object-cover'
// 					/>
// 				</div>

// 				{/* Product Info */}
// 				<div className='px-4 pt-4 font-primary'>
// 					<SecondaryHeading className='text-center line-clamp-2 h-[54px]'>
// 						{title}
// 					</SecondaryHeading>

// 					{/* Rating */}
// 					<Flex className='justify-center items-center gap-[2px] text-yellow-500 text-sm my-6'>
// 						{Array.from({ length: 5 }).map((_, i) => (
// 							<BiStar
// 								key={i}
// 								size={24}
// 								className={
// 									i < Math.floor(rating) ? 'fill-yellow-500' : 'text-textGray'
// 								}
// 							/>
// 						))}
// 						<span className='text-textGray ml-2'>({rating.toFixed(1)})</span>
// 					</Flex>

// 					{/* Price */}
// 					<Flex className='justify-center items-center gap-2 mb-6'>
// 						{oldPrice && (
// 							<SecondaryText className='font-semibold line-through text-textGray'>
// 								৳ {oldPrice.toFixed(2)}
// 							</SecondaryText>
// 						)}
// 						<SecondaryHeading className='text-primaryText font-bold'>
// 							৳ {price.toFixed(2)}
// 						</SecondaryHeading>
// 					</Flex>

// 					{/* Buttons */}
// 					<Flex className='gap-4 justify-between'>
// 						<CartButton
// 							buttonColor='bg-card-orderNowBtn hover:bg-card-addToCartBtn'
// 							buttonName='Order Now'
// 							onClick={() => {}}
// 						/>
// 						<CartButton
// 							buttonColor='bg-card-addToCartBtn hover:bg-card-orderNowBtn'
// 							buttonName='Add to Cart'
// 							onClick={() => {}}
// 						/>
// 					</Flex>
// 				</div>
// 			</div>
// 		</Link>
// 	);
// };

export default ProductCards;
