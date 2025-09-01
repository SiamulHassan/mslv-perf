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
		<Flex className='w-full flex-wrap lg:flex-nowrap items-start justify-between not-first:border-t-2 border-[#ededed] p-4'>
			{/* Left Side */}
			<div className='flex items-center gap-4'>
				<img
					src={image}
					alt={title}
					className='w-16 h-16 rounded-lg object-cover border'
				/>

				<div className='text-cartMainColor'>
					<h3 className='font-semibold text-cartListHeadSize'>{title}</h3>
					<p className='font-semibold text-cartListInfoSize'>
						Size: {size}
					</p>
					<p className=' font-semibold text-cartListInfoSize'>
						Color: {color}
					</p>
					<p className='mt-4 font-semibold text-cartListInfoSize'>৳{price}</p>
				</div>
			</div>

			{/* Right Side */}
			<Flex className='mt-4 ml-8 lg:mt-0 lg:flex-col items-center lg:items-end gap-4'>
				{/* Delete Button */}
				<button
					onClick={() => onRemove(id)}
					className='text-red-500 hover:text-red-600'
				>
					<BiSolidTrash size={20} />
				</button>

				{/* Quantity Controls */}
				<Flex className='w-[120px] lg:mt-8 items-center justify-between gap-2 bg-[#f0f0f0] rounded-full px-4 py-1'>
					<button
						className='text-lg font-bold text-gray-600'
						onClick={() => onDecrease(id)}
					>
						-
					</button>
					<span className='text-gray-800'>{quantity}</span>
					<button
						className='text-lg font-bold text-gray-600'
						onClick={() => onIncrease(id)}
					>
						+
					</button>
				</Flex>
			</Flex>
		</Flex>
	);
};

export default OrderSingleCart;
