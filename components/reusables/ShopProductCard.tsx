'use client';
import React, { useState } from 'react';
import { BiHeart, BiStar } from 'react-icons/bi';
import CartButton from './CartButton';
import Flex from './Flex';
import { CgEye } from 'react-icons/cg';
import CartDiscountBadge from './CartDiscountBadge';
import Link from 'next/link';
import { Modal, ProductModal, SecondaryHeading, SecondaryText } from './index';

type ProductCardProps = {
	id?: string;
	name: string;
	images?: any;
	discount?: number;
	rating?: any;
	regularPrice?: number;
	sellPrice?: number;
	gridColDesign?: string;
	gridColExtraDesign?: string;
	gridColBtnDesign?: any;
	categoryId?: string;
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
	categoryId
}: ProductCardProps) => {

	const [isOpen, setIsOpen] = useState(false);

	const handleShowProductModal = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault(); // Prevent default navigation
		e.stopPropagation(); // Stop event bubbling
		setIsOpen(!isOpen);
	};

	return (
		<>
			<Link href={`/products/${id}`} className={`${gridColDesign} flex bg-white shadow-xl border border-[#DBDBDB] hover:ring-3 hover:ring-[#009f9f] duration-200`}>
				{/* Image & Discount */}
				<div className='relative'>
					{discount ? <CartDiscountBadge discount={discount} /> : null}
					<Flex className='absolute flex-col top-2 right-2 gap-2'>
						<button className='flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'>
							<BiHeart className='text-card-wishlistColor text-[16px]' />
						</button>
						<button
							onClick={handleShowProductModal}
							className='flex items-center justify-center w-[30px] h-[30px] bg-white p-1 rounded-full shadow'>
							<CgEye className='text-card-quicviewColor text-[16px]' />
						</button>
					</Flex>
					<img
						src={images?.[0] ?? "/locals/t-shirt-2.jpg"}
						alt={name}
						className='w-full sm:w-[400px] h-[300px] bg-gray-200 object-cover'
					/>
				</div>

				{/* Product Info */}
				<div className='font-primaryFont '>
					<div className='p-4'>
						<SecondaryHeading className={`${gridColExtraDesign} line-clamp-2 h-[54px] font-medium`}>
							{name}
						</SecondaryHeading>

						{/* Rating */}
						<Flex className={`${gridColExtraDesign} items-center gap-1 text-yellow-500 text-sm my-2`}>
							{Array.from({ length: 5 }).map((_, i) => (
								<BiStar
									key={i}
									size={16}
									className={
										i < Math.floor(3.5) ? 'fill-yellow-500' : 'text-gray-300'
									}
								/>
							))}
							<span className='text-textGray ml-2'>({3.5?.toFixed(1)})</span>
						</Flex>

						{/* Price */}
						<Flex className={`${gridColExtraDesign} items-center gap-2`}>
							{sellPrice && (
								<SecondaryText className='font-medium line-through text-textGray'>
									৳ {sellPrice.toFixed(2)}
								</SecondaryText>
							)}
							<SecondaryHeading className='text-primaryText font-semibold'>
								৳ {regularPrice?.toFixed(2)}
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
			</Link>

			{/* Render Modal Outside Link */}
			{isOpen && (
				<Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
					<ProductModal id={id} categoryId={categoryId} name={name} images={images} discount={discount} regularPrice={regularPrice} sellPrice={sellPrice} rating={rating} setIsOpen={setIsOpen} />
				</Modal>
			)}
		</>
	);
};

export default ShopProductCard;
