import React from 'react';

type Props = {
	discount: any;
};

const CartDiscountBadge = ({ discount }: Props) => {
	return (
		<span className='absolute top-2 left-2 bg-card-offerColor text-white text-xs font-normal px-3 py-1'>
			{
				Number(discount) < 1 ? 
					"N/A"
				 :
					`-${discount}%`
			}
		</span>
	);
};

export default CartDiscountBadge;
