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
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/store/slices/CartSlice';
import { useRouter } from 'next/navigation';
import { addTowish, removeFromwish } from '@/store/slices/WishListslice';
import { toast } from 'react-toastify';
import { FaHeart } from 'react-icons/fa';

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

	// const isWished = useSelector((state: any) => state?.wishList.find((item: any) => item.id === id));
	const isWished = useSelector((state: any) => state?.wishlist?.items?.find((item: any) => item.id === id));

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
		toast.success(`${name} Added To Cart`, {
			autoClose: 1000,
			theme: "dark"
		})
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

		if (isWished) {
			toast.error(`${name} removed from wishlist`, {
				autoClose: 1000,
				theme: "dark"
			})
			return dispatch(removeFromwish({ id: id }))
		} else {

			dispatch(addTowish({
				id: id ?? "",
				name,
				size: ["M"],
				color: ["Black"],
				qty: 1,
				price: regularPrice ?? 0,
				img: images,
				categoryId: categoryId
			}));

			toast.success(`${name} Added to Wishlist`, {
				autoClose: 1000,
				theme: "dark"
			})
		}
	}

	return (
		<>
			<div className='relative shadow-xl border border-[#DBDBDB] hover:ring-3 hover:ring-card-addToCartBtn duration-200 p-4 bg-white'>
				<Link href={`/products/${id}`}>
					{/* <div className=''> */}
					{/* Image & Discount */}
					<div className='relative'>
						{/* {discount ? <CartDiscountBadge discount={discount} /> : "Null"} */}
						<CartDiscountBadge discount={discount} />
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
						{
							isWished ? (
								<FaHeart className='text-card-wishlistColor text-[16px]' />
							) : (
								<BiHeart className='text-card-wishlistColor text-[16px]' />
							)
						}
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

export default ProductCards;
