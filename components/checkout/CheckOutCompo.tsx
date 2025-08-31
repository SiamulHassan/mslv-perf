import React from 'react';
import { CheckOutArea } from '@/components/checkout';
import { Container, SecondaryHead } from '@/components/reusables';

type Props = {};

const CheckOutPage = (props: Props) => {
	return (
		<>
			<SecondaryHead secondaryHead='Checkout' />
			<CheckOutArea />
		</>
	);
};

export default CheckOutPage;
