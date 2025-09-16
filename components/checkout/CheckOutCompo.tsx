import React from 'react';
import { CheckOutArea } from '@/components/checkout';
import { SecondaryHead } from '@/components/reusables';

const CheckOutPage = () => {
	return (
		<>
			<SecondaryHead secondaryHead='Checkout' />
			<CheckOutArea />
		</>
	);
};

export default CheckOutPage;
