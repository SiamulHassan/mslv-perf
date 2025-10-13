'use client';
import React, { useEffect, useState } from 'react';
import { OrderTrackBottom, OrderTrackTop } from '@/components/orderTrackCompo';
import { useGetByIdQuery } from '@/store/services/commonApi';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';

const OrderTrackCompo = () => {
	const params = useSearchParams();
	const initialOrderId = params.get('orderId') || ''; // ✅ from URL param

	const [form, setForm] = useState({ orderId: initialOrderId });
	const [orderData, setOrderData] = useState<any>(null);

	// 🧩 Fetch order by ID when form.orderId is present
	const {
		data: orderTrack,
		isFetching,
		isError,
		refetch,
	} = useGetByIdQuery(
		{ path: 'orders', id: form.orderId },
		{ skip: !form.orderId }
	);
	console.log('order track:::', orderTrack);

	// ✅ Update local state when API returns data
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
			await refetch(); // ✅ Force re-fetch when submitting manually
		} catch (err) {
			toast.error('Failed to fetch order. Please try again.');
		}
	};
	console.log('order data::', orderData);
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
// import React, { useState } from 'react';
// import { OrderTrackBottom, OrderTrackTop } from '@/components/orderTrackCompo';
// import { useGetAllQuery, useGetByIdQuery } from '@/store/services/commonApi';
// import { useSearchParams } from 'next/navigation';

// const OrderTrackCompo = () => {
// 	const params = useSearchParams();
// 	const orderId = params.get('orderId');

// 	const { data: orderTrack } = useGetByIdQuery({ path: 'orders', id: orderId });

// 	const [form, setForm] = useState({
// 		// trackingNumber: '',
// 		// phone: '',
//     orderId: orderId || '',
// 	});

// 	const [orderData, setOrderData] = useState();

// 	const handleSubmit = (e: any) => {
// 		e.preventDefault();

// 		const trackedProduct = orderTrack?.orders?.doc.find(
// 			(product: any) => product.trackingNumber === form.trackingNumber
// 		);
// 		if (trackedProduct) {
// 			const phoneMatch = trackedProduct.address.phone === form.phone;
// 			if (phoneMatch) {
// 				setOrderData(trackedProduct);
// 			}
// 			if (!phoneMatch) {
// 				// console.log("Product not found:");
// 			}
// 		}
// 	};

// 	return (
// 		<>
// 			<OrderTrackTop setForm={setForm} form={form} onSubmit={handleSubmit} />
// 			<OrderTrackBottom orderData={orderData} />
// 		</>
// 	);
// };

// export default OrderTrackCompo;
