import React from 'react';
import { CartBottom, CartTop } from '@/components/cart';

type Props = {};

const CartComponent = (props: Props) => {
	return (
		<div className='flex flex-col  '>
			<CartTop />
			<CartBottom />
		</div>
	);
};

export default CartComponent;
