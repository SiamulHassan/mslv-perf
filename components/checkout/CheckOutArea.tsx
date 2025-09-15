'use client';
import React, { useState } from 'react';
import { Flex } from '@/components/reusables';
import { BillingDetails, YourOrder } from '@/components/checkout';

const CheckOutArea = () => {

	const [formData, setFormData] = useState({
		fullName: '',
		mobile: '',
		email: '',
		district: '',
		thana: '',
		area: '',
		address: '',
		notes: ''
	});

	const [cuponData, setCouponData] = useState({
		coupon: '',
	});

	const [selectedMethod, setSelectedMethod] = useState('');
	const [isAgreed, setIsAgreed] = useState(true);

	const handleConfirm = () => {
		console.log('Data:', formData);
		console.log('Coupon:', cuponData);
	}

	return (
		<Flex className='flex-col md:flex-row gap-10 items-start mt-10 font-primaryFont'>
			<BillingDetails setFormData={setFormData} formData={formData} />
			<YourOrder
				setcouponData={setCouponData}
				cuponData={cuponData}
				handleConfirm={handleConfirm} 
				setIsAgreed={setIsAgreed}
				isAgreed={isAgreed}
				setSelectedMethod={setSelectedMethod}
				selectedMethod={selectedMethod}/>
		</Flex>
	);
};

export default CheckOutArea;
