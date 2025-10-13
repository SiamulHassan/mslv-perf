'use client';
import React, { useState } from 'react';
import { Flex } from '@/components/reusables';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import WishListSingleCard from './WishListSingleCard';
import { clearwish } from '@/store/slices/WishListslice';
import { useRouter } from 'next/navigation';

const AllWishList = () => {

	const router = useRouter();
	const [spiner, setSpiner] = useState(false)
	const dispatch = useDispatch()
	const [selectAll, setSelectAll] = useState(false);

	const handleSelectAll = () => {
		setSelectAll((prev) => !prev);
	};

	const WishlistSliceData = useSelector((state: any) => state?.wishlist);

	const handleDelete = () => {
		if (selectAll) {
			dispatch(clearwish());
			setSelectAll(false);
		}
	};

	const checkout = () => {
		setSpiner(true)

		setTimeout(() => {
			setSpiner(false)
		}, 400);
		router.push('/checkout')
	}


	return (
		<Flex className='flex-col lg:flex-row gap-y-10 justify-between w-full mt-6 '>
			{/* Left Side: Wishlist Items */}
			<Flex className='flex-col gap-6 w-full lg:w-[65%]'>
				{/* Select All and Delete */}
				<Flex className='items-center justify-between bg-[#fff] rounded-full py-2 mb-4 px-5 ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0]'>
					<div className='flex items-center gap-3'>
						<input
							type='checkbox'
							className='w-4 h-4 rounded cursor-pointer'
							checked={selectAll}
							onChange={handleSelectAll}
						/>
						<span className='text-gray-600'>Select All</span>
					</div>
					<button
						onClick={handleDelete}
						className='bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 duration-200 cursor-pointer'>
						Delete
					</button>
				</Flex>

				{/* Wishlist Items */}
				<div className='p-4 bg-[#fff] rounded-md ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0] space-y-4'>
					{WishlistSliceData?.items?.map((items: any) => (
						<WishListSingleCard
							key={items.id}
							id={items?.id}
							name={items?.name}
							img={Array.isArray(items?.img) ? items.img[0] : items?.img ?? '/placeholder.png'}
							size={items?.size}
							color={items?.color}
							price={items?.price}
							qty={items?.qty}
						/>
					))}
				</div>
			</Flex>

			{/* Right Side - Order Summary */}
			<div className='w-full lg:w-[32%] p-4 lg:p-5 rounded-md self-start overflow-y-auto bg-[#fff] ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0] flex flex-col gap-6'>
				<h3 className='text-xl font-semibold mb-2'>Order Summary</h3>

				{/* Coupon Code */}
				<Flex className='flex-wrap gap-2'>
					<input
						type='text'
						placeholder='Coupon Code'
						className='flex-1 px-4 py-2 bg-[#00000022] placeholder-[#00000088] border border-gray-200 rounded-lg outline-none'
					/>
					<button className='bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors'>
						Apply
					</button>
				</Flex>

				{/* Price Breakdown */}
				<ul className='mb-6 text-cartMainColor'>
					<li className='mt-3 flex justify-between'>
						<span className='text-gray-600'>Price:</span>
						<span className='font-medium'>${WishlistSliceData?.subTotal}</span>
					</li>
					{/* <li className='mt-3 flex justify-between'>
						<span className='text-gray-600'>Discount (-10%)</span>
						<span className='font-medium text-red-600'>-$</span>
					</li> */}
					{/* <li className='mt-3 flex justify-between'>
						<span className='text-gray-600'>Delivery Fee</span>
						<span className='font-medium'>$</span>
					</li> */}
					<hr className='border-gray-200' />
					<li className='mt-3 flex justify-between'>
						<span className='font-semibold'>Total</span>
						<span className='font-semibold'>${WishlistSliceData?.subTotal}</span>
					</li>
				</ul>

				{/* checkout button */}
				<button
					onClick={() => checkout()}
					className={`${!WishlistSliceData && 'opacity-50 pointer-events-none cursor-not-allowed'} w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2`}
				>
					{
						spiner ? (
							<span className='loader' />
						) : (
							"Go to Checkout →"
						)
					}
				</button>
			</div>
		</Flex>
	);
};

export default AllWishList;
