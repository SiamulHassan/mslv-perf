'use client';
import React, { useState } from 'react';
import { BiHeart, BiStar } from 'react-icons/bi';
import CartButton from './CartButton';
import Flex from './Flex';
import { CgEye } from 'react-icons/cg';
import CartDiscountBadge from './CartDiscountBadge';
import Link from 'next/link';
import { Modal, ProductModal, SecondaryHeading, SecondaryText } from './index';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/CartSlice';
import { useRouter } from 'next/navigation';

type ProductCardProps = {
	id?: string;
	name: string;
	images?: any;
	discount?: number;
	rating?: any;
	regularPrice?: number;
	sellPrice?: any;
	gridColDesign?: string;
	gridColExtraDesign?: string;
	gridColBtnDesign?: any;
	categoryId?: string;
	ratingAverage?: any;
	ratingCount?: any;
	size?: any;
	color?: any;
	sizeChart?: any;
	viewMode?: any;
};

const ShopProductCard = ({
	id,
	name,
	images,
	discount,
	rating,
	regularPrice,
	sellPrice,
	gridColDesign,
	gridColExtraDesign,
	gridColBtnDesign,
	categoryId,
	viewMode,
	ratingAverage,
	ratingCount,
	sizeChart,
	size,
	color,
}: ProductCardProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const dispatch = useDispatch();
	const router = useRouter();

	const handleShowProductModal = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault(); // Prevent default navigation
		e.stopPropagation(); // Stop event bubbling
		setIsOpen(!isOpen);
	};

	const handleOrderNow = () => {
		dispatch(
			addToCart({
				id: id ?? '',
				name,
				size: ['M'],
				color: ['black'],
				qty: 1,
				price: regularPrice ?? 0,
				img: images,
				categoryId: categoryId,
			})
		);

		router.push('/checkout');
	};

	return (
		<>
			<div className='shadow-xl border border-[#DBDBDB] hover:ring-3 hover:ring-[#009f9f] duration-200'>
				<Link
					href={`/products/${id}`}
					className={`${gridColDesign} flex bg-white `}
				>
					{/* Image & Discount */}
					<div className='relative'>
						{discount ? <CartDiscountBadge discount={discount} /> : null}
						<Flex className='absolute flex-col top-2 right-2 gap-2'>
							<button className='flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'>
								<BiHeart className='text-card-wishlistColor text-[16px]' />
							</button>
							<button
								onClick={handleShowProductModal}
								className='flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'
							>
								<CgEye className='text-card-quicviewColor text-[16px]' />
							</button>
						</Flex>
						<img
							title={name}
							// src={'/locals/t-shirt-2.jpg'}
							src={images?.[0] || '/locals/t-shirt-2.jpg'}
							alt={name}
							className='w-full sm:w-[400px] h-[300px] bg-gray-200 object-cover'
						/>
					</div>

					{/* Product Info */}
					<div className='w-full flex flex-col justify-between'>
						<div className='font-primaryFont w-full pl-4 lg:pl-10'>
							<div className='p-4'>
								<SecondaryHeading
									className={`${gridColExtraDesign} line-clamp-2 h-[54px] font-medium`}
								>
									{name}
								</SecondaryHeading>

								{/* Rating */}
								<Flex
									className={`justify-center ${
										viewMode == 'grid'
											? 'md:justify-center'
											: 'md:justify-start'
									} items-center gap-[2px] text-yellow-500 text-sm my-2`}
								>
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
								<Flex className={`${gridColExtraDesign} items-center gap-2`}>
									{sellPrice < 1 && (
										<SecondaryText className='font-medium line-through text-textGray'>
											৳ {sellPrice.toFixed(2)}
										</SecondaryText>
									)}
									<SecondaryHeading className='text-primaryText font-semibold'>
										৳ {regularPrice?.toFixed(2)}
									</SecondaryHeading>
								</Flex>
							</div>
						</div>
						<div className='w-full'>
							<CartButton
								buttonColor={`w-full rounded-none bg-card-orderNowBtn hover:bg-card-addToCartBtn relative z-[300]`}
								buttonName='Order Now'
								hasIcon={true}
								onClick={handleOrderNow}
							/>
						</div>
					</div>
				</Link>
				{/* Buttons */}
			</div>

			{/* Render Modal Outside Link */}
			{isOpen && (
				<Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
					<ProductModal
						id={id}
						categoryId={categoryId}
						name={name}
						images={images}
						discount={discount}
						regularPrice={regularPrice}
						sellPrice={sellPrice}
						setIsOpen={setIsOpen}
						// rating={rating}

						ratingAverage={ratingAverage}
						ratingCount={ratingCount}
						size={size}
						color={color}
						sizeChart={sizeChart}
					/>
				</Modal>
			)}
		</>
	);
};

export default ShopProductCard;
