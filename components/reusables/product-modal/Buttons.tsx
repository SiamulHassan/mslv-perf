import React from 'react';
import Flex from '../Flex';
import { IoCartOutline } from 'react-icons/io5';
import { TbShoppingBagPlus } from 'react-icons/tb';
import { BuyNow, SecondaryAddToCartBtn } from '../buttons';

const Buttons = ({ handleQuantityChange, quantity, handleAddToCart, handleBuyNow }: any) => {
	return (
		<Flex className='flex-col sm:flex-row items-start sm:items-center gap-4 mb-6'>
			{/* Quantity Selector */}
			<Flex className='w-full justify-between sm:max-w-[140px] items-center border-2 border-subHeader rounded-md relative'>
				<span className='text-red-600 absolute text-2xl top-[-20px]'>*</span>
				<button
					onClick={() => handleQuantityChange(-1)}
					className='px-3 text-primaryText hover:bg-gray-100 transition-colors cursor-pointer'
					disabled={quantity <= 1}
				>
					−
				</button>
				<span className='px-4 py-[6px] font-semibold min-w-[50px] text-center'>
					{quantity}
				</span>
				<button
					onClick={() => handleQuantityChange(1)}
					className='px-3 text-primaryText hover:bg-gray-100 transition-colors cursor-pointer'
				>
					+
				</button>
			</Flex>

			{/* Buy Now Button */}
			<BuyNow onClick={handleBuyNow}>
				<IoCartOutline className='text-xl' />
				Buy Now
			</BuyNow>

			{/* Add to Cart Button */}
			<SecondaryAddToCartBtn onClick={handleAddToCart}>
				<TbShoppingBagPlus className='text-xl' />
				Add to cart
			</SecondaryAddToCartBtn>
		</Flex>
	);
};

export default Buttons;
