'use client';
import React, { useState } from 'react';
import { BiHeart, BiStar } from 'react-icons/bi';
import { CgEye } from 'react-icons/cg';
import { FaHeart } from 'react-icons/fa';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Flex from './Flex';
import CartButton from './CartButton';
import CartDiscountBadge from './CartDiscountBadge';
import { addToCart } from '@/store/slices/CartSlice';
import { addTowish, removeFromwish } from '@/store/slices/WishListslice';
import { Modal, ProductModal, SecondaryHeading, SecondaryText } from './index';

type ProductCardProps = {
	id: string;
	name: string;
	images: string[];
	discount?: number;
	ratingAverage: number;
	ratingCount: number;
	regularPrice: number;
	sellPrice?: number;
	categoryId: string;
	size?: string[];
	color?: string[];
	item?: any;
};

const ProductCards = ({
	id,
	name,
	images,
	discount,
	ratingAverage,
	ratingCount,
	regularPrice,
	sellPrice,
	categoryId,
	size,
	color,
	item,
}: ProductCardProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const dispatch = useDispatch();
	const router = useRouter();
	// console.log('item sizechart?', item);
	const isWished = useSelector((state: any) =>
		state?.wishlist?.items?.find((item: any) => item.id === id)
	);

	// pick default size/color dynamically
	const defaultSize = size?.[0] ?? 'M';
	const defaultColor = color?.[0] ?? '#000';
	// console.log('default size::', defaultSize);
	// console.log('default defaultColor::', defaultColor);
	const handleShowProductModal = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		e.stopPropagation();
		setIsOpen(true);
	};

	const handleAddToCart = () => {
		dispatch(
			addToCart({
				id,
				name,
				size: [defaultSize],
				color: [defaultColor],
				qty: 1,
				price: sellPrice ?? regularPrice ?? 0,
				img: images?.[0],
				categoryId,
			})
		);
		toast.success(`${name} added to cart`, { autoClose: 1000, theme: 'dark' });
		setIsOpen(false);
	};

	const handleOrderNow = () => {
		dispatch(
			addToCart({
				id,
				name,
				size: [defaultSize],
				color: [defaultColor],
				qty: 1,
				price: sellPrice ?? regularPrice ?? 0,
				img: images?.[0],
				categoryId,
			})
		);
		router.push('/checkout');
	};

	const handleWishList = (e: any) => {
		e.preventDefault();
		e.stopPropagation();

		if (isWished) {
			dispatch(removeFromwish({ id }));
			toast.error(`${name} removed from wishlist`, {
				autoClose: 1000,
				theme: 'dark',
			});
		} else {
			dispatch(
				addTowish({
					id,
					name,
					size: [defaultSize],
					color: [defaultColor],
					qty: 1,
					price: sellPrice ?? regularPrice ?? 0,
					img: images?.[0],
					categoryId,
				})
			);
			toast.success(`${name} added to wishlist`, {
				autoClose: 1000,
				theme: 'dark',
			});
		}
	};

	return (
		<>
			<div className='relative shadow-xl border border-[#DBDBDB] hover:ring-3 hover:ring-card-addToCartBtn duration-200 p-4 bg-white'>
				<Link href={`/products/${id}`}>
					<div className='relative'>
						<CartDiscountBadge discount={discount} />
						<img
							src={images?.[0] ?? '/placeholder.png'}
							alt={name}
							className='w-full h-[300px] bg-gray-200 object-cover'
						/>
					</div>

					<div className='px-4 pt-4 font-primary' title={name}>
						<SecondaryHeading className='text-center line-clamp-2 h-[54px] font-medium'>
							{name}
						</SecondaryHeading>

						{/* Rating */}
						<Flex className='justify-center items-center gap-[2px] text-yellow-500 text-sm my-4'>
							{Array.from({ length: 5 }).map((_, i) => (
								<BiStar
									key={i}
									size={22}
									className={
										i < Math.round(ratingAverage ?? 0)
											? 'fill-yellow-500'
											: 'text-textGray'
									}
								/>
							))}
							<span className='text-textGray ml-2'>
								({(ratingAverage ?? 0).toFixed(1)}
								{ratingCount ? `, ${ratingCount}` : ''})
							</span>
						</Flex>

						{/* Price */}
						<Flex className='justify-center items-center gap-2 mb-4'>
							{regularPrice && (
								<SecondaryText className='font-semibold line-through text-textGray'>
									৳ {regularPrice?.toFixed(2)}
								</SecondaryText>
							)}
							<SecondaryHeading className='text-primaryText font-bold'>
								৳ {(sellPrice ?? regularPrice)?.toFixed(2)}
							</SecondaryHeading>
						</Flex>
					</div>
				</Link>

				{/* Action Buttons */}
				<Flex className='absolute flex-col top-6 right-6 gap-2'>
					<button
						onClick={handleWishList}
						className='cursor-pointer hover:bg-[#ececec] duration-100 flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'
					>
						{isWished ? (
							<FaHeart className='text-card-wishlistColor text-[16px]' />
						) : (
							<BiHeart className='text-card-wishlistColor text-[16px]' />
						)}
					</button>

					<button
						onClick={handleShowProductModal}
						className='cursor-pointer hover:bg-[#ececec] duration-100 flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'
					>
						<CgEye className='text-card-quicviewColor text-[16px]' />
					</button>
				</Flex>

				{/* Cart Buttons */}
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

			{/* Modal */}
			{isOpen && (
				<Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
					<ProductModal
						id={id}
						name={name}
						images={images}
						discount={discount}
						regularPrice={regularPrice}
						sellPrice={sellPrice}
						setIsOpen={setIsOpen}
						//
						sizeChart={item?.sizeChart ?? null}
						ratingAverage={ratingAverage ?? 0} // ✅ pass correct field
						ratingCount={ratingCount ?? 0} // ✅ pass correct field
						categoryId={categoryId}
						size={size}
						color={color}
					/>
				</Modal>
			)}
		</>
	);
};

export default ProductCards;
