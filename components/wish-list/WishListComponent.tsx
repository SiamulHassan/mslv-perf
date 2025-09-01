import React from 'react';
import { WishListBottom, WishListTop } from '@/components/wish-list';

type Props = {};

const WishListComponent = (props: Props) => {
	return (
		<div className='flex flex-col'>
			<WishListTop />
			<WishListBottom />
		</div>
	);
};

export default WishListComponent;
