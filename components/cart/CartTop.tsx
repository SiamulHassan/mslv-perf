import React from 'react';
import { Flex, SecondaryHead } from '@/components/reusables';
import Link from 'next/link';

type Props = {};

const CartTop = (props: Props) => {
	return (
		<section className='pt-10 px-4 md:px-0 text-center'>
			<SecondaryHead border={false} secondaryHead='Your Shopping Cart' />
		</section>
	);
};

export default CartTop;
