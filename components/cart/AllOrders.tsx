'use client';
import React from 'react';
import { Flex } from '@/components/reusables';
import { OrderSingleCart } from '../checkout';
import Link from 'next/link';
import { useSelector } from 'react-redux';

const AllWishList = () => {

	const allCartData = useSelector((state: any) => state.cart);
	console.log('All Cart Data:', allCartData);

	return (
		<Flex className='flex-col lg:flex-row gap-y-10 justify-between w-full mt-6 '>
			{/* Left Side: Wishlist Items */}
			<Flex className='flex-col gap-6 w-full lg:w-[65%]'>
				{/* Select All and Delete */}
				<Flex className='items-center justify-between bg-[#fff] rounded-full py-2 mb-4 px-5 ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0]'>
					<div className='flex items-center gap-3'>
						<input type='checkbox' className='w-4 h-4 rounded' />
						<span className='text-gray-600'>Select All</span>
					</div>
					<button className='bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors'>
						Delete
					</button>
				</Flex>

				{/* Wishlist Items */}
				{
					allCartData ? (
						<div className='p-4 bg-[#fff] rounded-md ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0] space-y-4'>
							{allCartData.items?.map((items: any) => (
								<OrderSingleCart
									key={items.id}
									id={items?.id.toString()}
									name={items?.name}
									img={items?.img}
									size={items?.size}
									color={items?.color}
									price={items?.price}
									quantity={items?.quantity}
									onIncrease={id => { }}
									onDecrease={id => { }}
								/>
							))}
						</div>
					) : (
						<p className='text-black text-2xl text-center'>No items in the cart.</p>
					)
				}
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
						<span className='text-gray-600'>Subtotal</span>
						<span className='font-medium'>$</span>
					</li>
					<li className='mt-3 flex justify-between'>
						<span className='text-gray-600'>Discount (-10%)</span>
						<span className='font-medium text-red-600'>-$</span>
					</li>
					<li className='mt-3 flex justify-between'>
						<span className='text-gray-600'>Delivery Fee</span>
						<span className='font-medium'>$</span>
					</li>
					<hr className='border-gray-200' />
					<li className='mt-3 flex justify-between'>
						<span className='font-semibold'>Total</span>
						<span className='font-semibold'>$</span>
					</li>
				</ul>

				{/* Checkout Button */}
				<Link
					href='/checkout'
					className='w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2'
				>
					Go to Checkout →
				</Link>
			</div>
		</Flex>
	);
};

export default AllWishList;
