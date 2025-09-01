import React from 'react';
import { SecondaryHead } from '../reusables';

type Props = {};

const WishListTop = (props: Props) => {
	return (
		<section className='pt-10 px-4 md:px-0 text-center'>
			<SecondaryHead secondaryHead='Wish List' />
		</section>
	);
};

export default WishListTop;
