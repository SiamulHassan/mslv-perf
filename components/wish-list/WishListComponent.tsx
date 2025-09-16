import React from 'react';
import { WishListBottom, WishListTop } from '@/components/wish-list';

const WishListComponent = () => {
	return (
		<div className='flex flex-col'>
			<WishListTop />
			<WishListBottom />
		</div>
	);
};

export default WishListComponent;
