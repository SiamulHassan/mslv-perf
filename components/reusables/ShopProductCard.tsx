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

const ShopProductCard = ({
	title,
	image,
	discount,
	rating,
	price,
	oldPrice,
}: any) => {
	return (
		<Link href={`/products/ksi23230hg`}>
			<div className='bg-white shadow-xl border border-[#DBDBDB] hover:ring-3 hover:ring-[#009f9f] duration-200'>
				{/* Image & Discount */}
				<div className='relative'>
					{discount ? <CartDiscountBadge discount={discount} /> : null}
					<Flex className='absolute flex-col top-2 right-2 gap-2'>
						<button className=' bg-white p-1 rounded-full shadow'>
							<BiHeart className='text-gray-500 text-xl' />
						</button>
						<button className=' bg-white p-1 rounded-full shadow'>
							<CgEye className='text-gray-500 text-xl' />
						</button>
					</Flex>
					<img
						src={image}
						alt={title}
						className='w-full h-[250px] bg-gray-200 object-cover'
					/>
				</div>

				{/* Product Info */}
				<div className='font-primary '>
					<div className='p-4'>
						<h3 className='text-md font-semibold text-gray-800 text-center line-clamp-1'>
							{title}
						</h3>

						{/* Rating */}
						<Flex className='justify-center items-center gap-1 text-yellow-500 text-sm my-2'>
							{Array.from({ length: 5 }).map((_, i) => (
								<BiStar
									key={i}
									size={16}
									className={
										i < Math.floor(rating) ? 'fill-yellow-500' : 'text-gray-300'
									}
								/>
							))}
							<span className='text-gray-600 ml-1'>({rating.toFixed(1)})</span>
						</Flex>

						{/* Price */}
						<Flex className='justify-center items-center gap-2 mb-3'>
							{oldPrice && (
								<span className='line-through text-gray-400 text-sm'>
									৳ {oldPrice.toFixed(2)}
								</span>
							)}
							<span className='text-green-600 font-bold text-lg'>
								৳ {price.toFixed(2)}
							</span>
						</Flex>
					</div>

					{/* Buttons */}
					<div className=''>
						<CartButton
							buttonColor='rounded-none bg-[#009f9f] hover:bg-[#00d0b0]'
							buttonName='Order Now'
							hasIcon={true}
							onClick={() => {}}
						/>
					</div>
				</div>
			</div>
		</Link>
	);
};

export default ShopProductCard;
