'use client';
import { useEffect, useState } from 'react';
import { Flex } from '@/components/reusables';
import { BillingDetails, YourOrder } from '@/components/checkout';
import { useAddOrderPlacementMutation } from '@/store/services/commonApi';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { clearCart } from '@/store/slices/CartSlice';

const CheckOutArea = () => {
	const [addOrderPlacement, result] = useAddOrderPlacementMutation();
	const [isLoading, setIsLoading] = useState(false);
	const router = useRouter();
	const dispatch = useDispatch();
	const allCartData = useSelector((state: any) => state.cart);
	const [cartCalc, setCartCalc] = useState<any>({
		couponCode: null,
		discount: null,
		total: null,
	});
	const phoneRegex = /^01\d{9}$/;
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

	const [cuponData, setCouponData] = useState({
		coupon: '',
	});
	const [userToken, setUserToken] = useState<string | null>(null);
	const [userId, setUserId] = useState<string | null>(null);
	const [selectedMethod, setSelectedMethod] = useState('');
	const [isAgreed, setIsAgreed] = useState(true);

	// For showing error messages
	const [errors, setErrors] = useState<{ [key: string]: string }>({});

	const validateForm = () => {
		const newErrors: { [key: string]: string } = {};

		if (!address.name) newErrors.name = 'Name is required';
		if (!address.phone) {
			newErrors.phone = 'Phone number is required';
		} else if (!phoneRegex.test(address.phone)) {
			newErrors.phone =
				'Invalid phone number. Must be 11 digits and start with 01.';
		}

		if (!address.district) newErrors.district = 'District is required';
		if (!address.thana) newErrors.thana = 'Thana is required';
		if (!address.area) newErrors.area = 'Area is required';

		setErrors(newErrors);

		// Return true if no errors
		return Object.keys(newErrors).length === 0;
	};

	const handleConfirm = async (e: any) => {
		e.preventDefault();
		setIsLoading(true);
		// console.log('you clicked con');
		if (!validateForm()) {
			return setIsLoading(false);
		}

		let processedData: any;
		try {
			if (userToken) {
				if (cartCalc?.total) {
					processedData = {
						address,
						items: [...allCartData.items],
						subTotal: allCartData.subTotal,
						total: cartCalc?.total,
						couponCode: cartCalc?.couponCode,
						discount: cartCalc?.discount,
						selectedMethod,
						isAgreedWithTerms: isAgreed,
						userId,
					};
				} else {
					processedData = {
						address,
						items: [...allCartData.items],
						subTotal: allCartData.subTotal,
						total: allCartData.total,
						couponCode: null,
						selectedMethod,
						isAgreedWithTerms: isAgreed,
						userId,
					};
				}
			} else {
				if (cartCalc?.total) {
					processedData = {
						address,
						items: [...allCartData.items],
						subTotal: allCartData.subTotal,
						total: cartCalc?.total,
						couponCode: cartCalc?.couponCode,
						discount: cartCalc?.discount,
						selectedMethod,
						isAgreedWithTerms: isAgreed,
					};
				} else {
					processedData = {
						address,
						items: [...allCartData.items],
						subTotal: allCartData.subTotal,
						total: allCartData.total,
						couponCode: null,
						selectedMethod,
						isAgreedWithTerms: isAgreed,
					};
				}
			}
			// console.log('processed data::', processedData);
			const res = await addOrderPlacement(processedData).unwrap();
			// console.log('ofder id::::', res);
			// console.log('res', res);
			dispatch(clearCart())
			setIsLoading(false);
			toast.success(res?.message, {
				position: 'top-right',
				autoClose: 1000,
				progress: undefined,
				theme: 'dark',
			});
			// router.push(`/order-track?orderId=${res?.data?.id}`);
			router.push(`/order-track?orderId=${res?.data?.id}`);
		} catch (error) {
			console.log(error);
		}
	};
	//
	useEffect(() => {
		if (typeof window !== 'undefined') {
			const id = localStorage.getItem('id');
			if (id) {
				setUserId(id);
			}
		}
	}, []);

	// Get token from localStorage
	useEffect(() => {
		if (typeof window !== 'undefined') {
			const token = localStorage.getItem('token');
			if (token) setUserToken(token);
		}
	}, []);
	//
	useEffect(() => {
		if (result.isError) {
			toast.error('Error placing order');
		}
	}, [result]);

	return (
		<Flex className='flex-col md:flex-row gap-10 items-start mt-10 font-primaryFont'>
			<BillingDetails
				setAddress={setAddress}
				address={address}
				errors={errors}
			/>
			<YourOrder
				allCartData={allCartData}
				ispiner={isLoading}
				setcouponData={setCouponData}
				cuponData={cuponData}
				handleConfirm={handleConfirm}
				setCartCalc={setCartCalc}
				cartCalc={cartCalc}
				setIsAgreed={setIsAgreed}
				isAgreed={isAgreed}
				setSelectedMethod={setSelectedMethod}
				selectedMethod={selectedMethod}
			/>
		</Flex>
	);
};

export default CheckOutArea;
