'use client';
import React from 'react';
import { BiSolidTrash } from 'react-icons/bi';
import { Flex } from '@/components/reusables';
import { useDispatch } from 'react-redux';
import { removeFromCart, updateCartItemQuantity } from '@/store/slices/CartSlice';

type CartItemProps = {
	id: string;
	img: string;
	name: string;
	size: string;
	color: string;
	price: number;
	quantity: number;
};

const OrderSingleCart = ({
	id,
	img,
	name,
	size,
	color,
	price,
	quantity
}: CartItemProps) => {

	const dispatch = useDispatch()

	const handleRemove = () => {
		dispatch(removeFromCart({ id }))
	}

	const handleQuantityChange = (newQuantity: number) => {
		dispatch(updateCartItemQuantity({ id, quantity: newQuantity }));
	};

	return (
		<div className='w-full p-4 bg-white rounded-2xl shadow-sm ring ring-[#ededed] flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center'>
			{/* Left Side: Image + Info */}
			<div className='flex items-start lg:items-center gap-4 flex-1'>
				<img
					src={img}
					alt={name}
					className='w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover border border-gray-200'
				/>

				<div className='text-cartMainColor'>
					<h3 className='font-semibold text-cartListHeadSize'>{name}</h3>
					<p className='font-semibold text-cartListInfoSize'>
						Size: {size}
					</p>
					<p className=' font-semibold text-cartListInfoSize'>
						Color: {color}
					</p>
					<p className='mt-4 font-semibold text-cartListInfoSize'>৳{price}</p>
				</div>
			</div>

			{/* Right Side: Quantity + Delete */}
			<div className='flex flex-row  md:flex-col  items-center  md:items-end  gap-3'>
				{/* Delete Button */}
				<button
					onClick={handleRemove}
					className='shrink-0 h-9 w-9 flex items-center justify-center text-red-500 hover:text-red-600 md:self-end cursor-pointer'
				>
					<BiSolidTrash size={22} />
				</button>

				{/* Quantity Controls */}
				<Flex className='w-[110px] md:w-[120px] items-center justify-between gap-2 bg-[#f0f0f0] rounded-full px-3  mt-1'>
					<button
						onClick={() => handleQuantityChange(quantity - 1)}
						className='text-gray-600 font-bold text-lg hover:text-gray-800 transition-colors cursor-pointer p-1'
					>
						-
					</button>
					<span className='text-gray-800 font-medium'>{quantity}</span>
					<button
						onClick={() => handleQuantityChange(quantity + 1)}
						className='text-gray-600 font-bold text-lg hover:text-gray-800 transition-colors cursor-pointer p-2'
					>
						+
					</button>
				</Flex>
			</div>
		</div>
	);
};

export default OrderSingleCart;
