'use client';
import React, { useState } from 'react';
import { Flex } from '@/components/reusables';
import { BillingDetails, YourOrder } from '@/components/checkout';
import { useAddOrderPlacementMutation } from '@/store/services/commonApi';
import { useSelector } from 'react-redux';

const CheckOutArea = () => {
	const [addOrderPlacement] = useAddOrderPlacementMutation();

	const [address, setAddress] = useState({
		name: '',
		phone: '',
		email: '',
		district: '',
		thana: '',
		area: '',
		address: '',
		notes: '',
	});

	const allCartData = useSelector((state: any) => state.cart);
	console.log('allCartData', allCartData);

	const [cuponData, setCouponData] = useState({
		coupon: '',
	});

	const [selectedMethod, setSelectedMethod] = useState('');
	const [isAgreed, setIsAgreed] = useState(true);

	const handleConfirm = async (e: any) => {
		e.preventDefault();
		try {
			const processedData = {
				address,
				items: [...allCartData.items],
				subTotal: allCartData.subTotal,
				total: allCartData.total,
				// cuponData,
				// selectedMethod,
				// isAgreed
			};

			const res = await addOrderPlacement(processedData).unwrap()
			// console.log('res', processedData);
			console.log('res', res);
		} catch (error) {}
	};

	return (
		<Flex className='flex-col md:flex-row gap-10 items-start mt-10 font-primaryFont'>
			<BillingDetails setAddress={setAddress} address={address} />
			<YourOrder
				allCartData={allCartData}
				setcouponData={setCouponData}
				cuponData={cuponData}
				handleConfirm={handleConfirm}
				setIsAgreed={setIsAgreed}
				isAgreed={isAgreed}
				setSelectedMethod={setSelectedMethod}
				selectedMethod={selectedMethod}
			/>
		</Flex>
	);
};

export default CheckOutArea;
