import React from 'react';
import { CartBottom, CartTop } from '@/components/cart';

const CartComponent = () => {
	return (
		<div className='flex flex-col  '>
			<CartTop />
			<CartBottom />
		</div>
	);
};

export default CartComponent;
