'use client';
import React from 'react';
import { BiHeart, BiStar } from 'react-icons/bi';
import CartButton from './CartButton';
import Flex from './Flex';
import { CgEye } from 'react-icons/cg';
import CartDiscountBadge from './CartDiscountBadge';
import Link from 'next/link';

type ProductCardProps = {
	title: string;
	image: string;
	discount?: number;
	rating: number;
	price: number;
	oldPrice?: number;
};

const ProductCards = ({
	title,
	image,
	discount,
	rating,
	price,
	oldPrice,
}: ProductCardProps) => {
	return (
		<Link href={`/products/ksi23230hg`}>
			<div className='p-4 bg-white rounded-xl shadow-xl border border-[#DBDBDB] hover:ring-3 hover:ring-[#009f9f] duration-200'>
				{/* Image & Discount */}
				<div className='relative'>
					{discount ? <CartDiscountBadge discount={discount} /> : null}
					<Flex className='absolute flex-col top-2 right-2 gap-2'>
						<button className='flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'>
							<BiHeart className='text-gray-500 text-[16px]' />
						</button>
						<button className='flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'>
							<CgEye className='text-gray-500 text-[16px]' />
						</button>
					</Flex>
					<img
						src={image}
						alt={title}
						className='w-full h-[250px] bg-gray-200 object-cover'
					/>
				</div>

				{/* Product Info */}
				<div className='px-4 pt-4 font-primary'>
					<h3 className='text-[20px] font-bold text-gray-800 text-center line-clamp-2 h-[54px]'>
						{title}
					</h3>

					{/* Rating */}
					<Flex className='justify-center items-center gap-[2px] text-yellow-500 text-sm my-6'>
						{Array.from({ length: 5 }).map((_, i) => (
							<BiStar
								key={i}
								size={24}
								className={
									i < Math.floor(rating) ? 'fill-yellow-500' : 'text-gray-300'
								}
							/>
						))}
						<span className='text-gray-600 ml-2'>({rating.toFixed(1)})</span>
					</Flex>

					{/* Price */}
					<Flex className='justify-center items-center gap-2 mb-6'>
						{oldPrice && (
							<span className='font-semibold line-through text-gray-400 text-[14px]'>
								৳ {oldPrice.toFixed(2)}
							</span>
						)}
						<span className='text-green-600 font-bold text-[20px]'>
							৳ {price.toFixed(2)}
						</span>
					</Flex>

					{/* Buttons */}
					<Flex className='gap-4 justify-between'>
						<CartButton
							buttonColor='bg-[#009f9f] hover:bg-[#00d0b0]'
							buttonName='Order Now'
							onClick={() => {}}
						/>
						<CartButton
							buttonColor='bg-[#00d0b0] hover:bg-[#009f9f]'
							buttonName='Add to Cart'
							onClick={() => {}}
						/>
					</Flex>
				</div>
			</div>
		</Link>
	);
};

export default ProductCards;
