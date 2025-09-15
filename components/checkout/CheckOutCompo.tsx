import React from 'react';
import { CheckOutArea } from '@/components/checkout';
import { Container, SecondaryHead } from '@/components/reusables';

const CheckOutPage = () => {
	return (
		<>
			<SecondaryHead secondaryHead='Checkout' />
			<CheckOutArea />
		</>
	);
};

export default CheckOutPage;
