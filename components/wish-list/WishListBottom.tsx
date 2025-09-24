import React from 'react';
import AllWishList from './AllWishList';

const WishListBottom = () => {
	return (
		<section className='mt-10 px-4 md:px-0 mb-section font-primaryFont'>
			<p className='font-semibold text-wishListMainSize text-wishListMainColor'>Your Wish List</p>
			
			<AllWishList />
		</section>
	);
};

export default WishListBottom;
