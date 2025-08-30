import React from 'react';

type Props = {
	discount: number;
};

const CartDiscountBadge = ({ discount }: Props) => {
	return (
		<span className='absolute top-2 left-2 bg-card-offerColor text-white text-sm font-normal px-4 py-1'>
			-{discount}%
		</span>
	);
};

export default CartDiscountBadge;
