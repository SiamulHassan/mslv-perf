import React from 'react';
import { AllOrders } from '@/components/cart';

type Props = {};

const CartBottom = (props: Props) => {
	return (
		<section className='mt-10 px-4 md:px-0 mb-section font-primaryFont'>
			<p className='font-semibold text-cartSubHeadSize text-cartMainColor '>Your Cart</p>

			<AllOrders />
		</section>
	);
};

export default CartBottom;
