import React from 'react';
import { Flex } from '@/components/reusables';
import { BillingDetails, YourOrder } from '@/components/checkout';

const CheckOutArea = () => {
	return (
		<Flex className='flex-col md:flex-row gap-10 items-start mt-10 font-primaryFont'>
			<BillingDetails />
			<YourOrder />
		</Flex>
	);
};

export default CheckOutArea;
