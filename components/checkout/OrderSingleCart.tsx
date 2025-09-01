'use client';
import React from 'react';
import { BiSolidTrash } from 'react-icons/bi';
import { Flex } from '@/components/reusables';

type CartItemProps = {
	id: string;
	image: string;
	title: string;
	size: string;
	color: string;
	price: number;
	quantity: number;
	onIncrease: (id: string) => void;
	onDecrease: (id: string) => void;
	onRemove: (id: string) => void;
};

const OrderSingleCart = ({
	id,
	image,
	title,
	size,
	color,
	price,
	quantity,
	onIncrease,
	onDecrease,
	onRemove,
}: CartItemProps) => {
	return (
		<div className='w-full p-4 bg-white rounded-2xl shadow-sm ring ring-[#ededed] flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center'>
			{/* Left Side: Image + Info */}
			<div className='flex items-start lg:items-center gap-4 flex-1'>
				<img
					src={image}
					alt={title}
					className='w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover border border-gray-200'
				/>
				<div className='flex-1 flex flex-col gap-1'>
					<h3 className='text-gray-900 font-semibold text-sm md:text-base'>
						{title}
					</h3>
					<p className='text-gray-600 text-xs md:text-sm'>Size: {size}</p>
					<p className='text-gray-600 text-xs md:text-sm'>Color: {color}</p>
					<p className='text-gray-900 font-semibold mt-2 text-base md:text-lg'>
						৳{price}
					</p>
				</div>
			</div>

			{/* Right Side: Quantity + Delete */}
			<div className='flex flex-row  md:flex-col  items-center  md:items-end  gap-3'>
				{/* Delete Button */}
				<button
					onClick={() => onRemove(id)}
					className='shrink-0 h-9 w-9 flex items-center justify-center text-red-500 hover:text-red-600 md:self-end'
				>
					<BiSolidTrash size={22} />
				</button>

				{/* Quantity Controls */}
				<Flex className='w-[110px] md:w-[120px] items-center justify-between gap-2 bg-[#f0f0f0] rounded-full px-3 py-1 mt-1'>
					<button
						onClick={() => onDecrease(id)}
						className='text-gray-600 font-bold text-lg hover:text-gray-800 transition-colors'
					>
						-
					</button>
					<span className='text-gray-800 font-medium'>{quantity}</span>
					<button
						onClick={() => onIncrease(id)}
						className='text-gray-600 font-bold text-lg hover:text-gray-800 transition-colors'
					>
						+
					</button>
				</Flex>
			</div>
		</div>
	);
};

export default OrderSingleCart;
