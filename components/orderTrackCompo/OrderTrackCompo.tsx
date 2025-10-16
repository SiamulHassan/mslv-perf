'use client';

import { useEffect, useState } from 'react';
import { OrderTrackBottom, OrderTrackTop } from '@/components/orderTrackCompo';
import { useGetByIdQuery } from '@/store/services/commonApi';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';

const OrderTrackCompo = () => {
	const params = useSearchParams();
	const initialOrderId = params?.get('orderId') || ''; // ✅ Safe access
	console.log('order id after redirect:', initialOrderId);
	const [form, setForm] = useState({ orderId: initialOrderId });
	const [orderData, setOrderData] = useState<any>(null);

	// 🧩 Fetch order by ID when available
	const {
		data: orderTrack,
		isFetching,
		isError,
		refetch,
	} = useGetByIdQuery(
		{ path: 'orders', id: form.orderId },
		{ skip: !form.orderId }
	);
	console.log('order data:', orderTrack);
	useEffect(() => {
		if (orderTrack?.order) {
			setOrderData(orderTrack.order);
		} else {
			setOrderData(null);
		}
	}, [orderTrack]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!form.orderId.trim()) {
			toast.error('Please enter a valid Order ID');
			return;
		}
		try {
			await refetch(); // ✅ Force manual refetch
		} catch (err) {
			toast.error('Failed to fetch order. Please try again.');
		}
	};

	return (
		<>
			<OrderTrackTop setForm={setForm} form={form} onSubmit={handleSubmit} />

			{isFetching && (
				<p className='text-center py-10 text-gray-500'>
					Loading order details...
				</p>
			)}

			{!isFetching && isError && (
				<p className='text-center py-10 text-red-500 font-medium'>
					Could not find order. Please check your ID.
				</p>
			)}

			{!isFetching && orderData && <OrderTrackBottom orderData={orderData} />}

			{!isFetching && !orderData && !isError && (
				<p className='text-center py-10 text-gray-500'>
					Enter an Order ID to see details.
				</p>
			)}
		</>
	);
};

export default OrderTrackCompo;

// 'use client';
// import React, { useEffect, useState } from 'react';
// import { OrderTrackBottom, OrderTrackTop } from '@/components/orderTrackCompo';
// import { useGetByIdQuery } from '@/store/services/commonApi';
// import { useSearchParams } from 'next/navigation';
// import { toast } from 'react-toastify';

// const OrderTrackCompo = () => {
// 	const params = useSearchParams();
// 	const initialOrderId = params.get('orderId') || ''; // ✅ from URL param

// 	const [form, setForm] = useState({ orderId: initialOrderId });
// 	const [orderData, setOrderData] = useState<any>(null);

// 	// 🧩 Fetch order by ID when form.orderId is present
// 	const {
// 		data: orderTrack,
// 		isFetching,
// 		isError,
// 		refetch,
// 	} = useGetByIdQuery(
// 		{ path: 'orders', id: form.orderId },
// 		{ skip: !form.orderId }
// 	);
// 	console.log('order track:::', orderTrack);

// 	// ✅ Update local state when API returns data
// 	useEffect(() => {
// 		if (orderTrack?.order) {
// 			setOrderData(orderTrack.order);
// 		} else {
// 			setOrderData(null);
// 		}
// 	}, [orderTrack]);

// 	const handleSubmit = async (e: React.FormEvent) => {
// 		e.preventDefault();
// 		if (!form.orderId.trim()) {
// 			toast.error('Please enter a valid Order ID');
// 			return;
// 		}
// 		try {
// 			await refetch(); // ✅ Force re-fetch when submitting manually
// 		} catch (err) {
// 			toast.error('Failed to fetch order. Please try again.');
// 		}
// 	};
// 	console.log('order data::', orderData);
// 	return (
// 		<>
// 			<OrderTrackTop setForm={setForm} form={form} onSubmit={handleSubmit} />

// 			{isFetching && (
// 				<p className='text-center py-10 text-gray-500'>
// 					Loading order details...
// 				</p>
// 			)}

// 			{!isFetching && isError && (
// 				<p className='text-center py-10 text-red-500 font-medium'>
// 					Could not find order. Please check your ID.
// 				</p>
// 			)}

// 			{!isFetching && orderData && <OrderTrackBottom orderData={orderData} />}

// 			{!isFetching && !orderData && !isError && (
// 				<p className='text-center py-10 text-gray-500'>
// 					Enter an Order ID to see details.
// 				</p>
// 			)}
// 		</>
// 	);
// };

// export default OrderTrackCompo;
