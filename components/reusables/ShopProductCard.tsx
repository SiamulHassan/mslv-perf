'use client';
import React from 'react';
import { BiHeart, BiStar } from 'react-icons/bi';
import CartButton from './CartButton';
import Flex from './Flex';
import { CgEye } from 'react-icons/cg';
import CartDiscountBadge from './CartDiscountBadge';
import Link from 'next/link';
import { SecondaryHeading, SecondaryText } from './index';

type ProductCardProps = {
	title: string;
	image: string;
	discount?: number;
	rating: number;
	price: number;
	oldPrice?: number;
	gridColDesign?: string;
	gridColExtraDesign?: string;
	gridColBtnDesign?: string;
};

const ShopProductCard = ({
	title,
	image,
	discount,
	rating,
	price,
	oldPrice,
	gridColDesign,
	gridColExtraDesign,
	gridColBtnDesign,
}: any) => {
	return (
		<Link href={`/products/ksi23230hg`}>
			<Flex className={`${gridColDesign} bg-white shadow-xl border border-[#DBDBDB] hover:ring-3 hover:ring-[#009f9f] duration-200`}>
				{/* Image & Discount */}
				<div className='relative'>
					{discount ? <CartDiscountBadge discount={discount} /> : null}
					<Flex className='absolute flex-col top-2 right-2 gap-2'>
						<button className='flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'>
							<BiHeart className='text-card-wishlistColor text-[16px]' />
						</button>
						<button className='flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'>
							<CgEye className='text-card-quicviewColor text-[16px]' />
						</button>
					</Flex>
					<img
						src={image}
						alt={title}
						className='w-full sm:w-[400px] h-[300px] bg-gray-200 object-cover'
					/>
				</div>

				{/* Product Info */}
				<div className='font-primaryFont '>
					<div className='p-4'>
						<SecondaryHeading className={`${gridColExtraDesign} line-clamp-2 h-[54px]`}>
							{title}
						</SecondaryHeading>

						{/* Rating */}
						<Flex className={`${gridColExtraDesign} items-center gap-1 text-yellow-500 text-sm my-2`}>
							{Array.from({ length: 5 }).map((_, i) => (
								<BiStar
									key={i}
									size={16}
									className={
										i < Math.floor(rating) ? 'fill-yellow-500' : 'text-gray-300'
									}
								/>
							))}
							<span className='text-textGray ml-2'>({rating.toFixed(1)})</span>
						</Flex>

						{/* Price */}
						<Flex className={`${gridColExtraDesign} items-center gap-2 mb-6`}>
							{oldPrice && (
								<SecondaryText className='font-semibold line-through text-textGray'>
									৳ {oldPrice.toFixed(2)}
								</SecondaryText>
							)}
							<SecondaryHeading className='text-primaryText font-bold'>
								৳ {price.toFixed(2)}
							</SecondaryHeading>
						</Flex>
					</div>

					{/* Buttons */}
					<div className=''>
						<CartButton
							buttonColor={`${gridColBtnDesign} rounded-none bg-card-orderNowBtn hover:bg-card-addToCartBtn`}
							buttonName='Order Now'
							hasIcon={true}
							onClick={() => { }}
						/>
					</div>
				</div>
			</Flex>
		</Link>
	);
};

export default ShopProductCard;
