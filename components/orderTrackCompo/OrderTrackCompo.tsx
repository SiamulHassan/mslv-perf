'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import { useGetByIdQuery, usePostMutation } from '@/store/services/commonApi';
import OrderTrackTop from './OrderTrackTop';
import OrderTrackBottom from './OrderTrackBottom';

const OrderTrackCompo = () => {
	const params = useSearchParams();
	const initialOrderId = params?.get('orderId') || '';

	const [orderData, setOrderData] = useState<any>(null);
	const [form, setForm] = useState({
		orderId: initialOrderId,
		phone: '',
	});

	// ✅ RTK Query: Fetch by ID
	const {
		data: orderTrack,
		isFetching,
		isError,
		refetch,
	} = useGetByIdQuery(
		{ path: 'orders', id: form.orderId },
		{ skip: !form.orderId || !!form.phone }
	);

	// ✅ RTK Mutation: Track by phone or ID
	const [trackOrder, { isLoading: isTracking }] = usePostMutation();

	// ✅ Update when orderTrack (GET) returns
	useEffect(() => {
		if (orderTrack?.order) {
			const fetchedOrder = orderTrack.order;
			setOrderData(fetchedOrder);

			// ✅ Auto-fill phone field if found
			const fetchedPhone = fetchedOrder?.address?.phone || '';
			setForm(prev => ({ ...prev, phone: fetchedPhone }));
		}
	}, [orderTrack]);

	// ✅ Handle submit
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!form.orderId && !form.phone) {
			toast.error('Please enter an Order ID or Phone Number');
			return;
		}

		try {
			let result;

			if (form.phone && !form.orderId) {
				// ✅ Track by phone
				result = await trackOrder({
					path: 'orders/track-order',
					body: { phone: form.phone },
				}).unwrap();
			} else if (form.orderId) {
				// ✅ Track by ID (or ID + phone)
				result = await trackOrder({
					path: 'orders/track-order',
					body: { orderId: form.orderId, phone: form.phone || undefined },
				}).unwrap();
			}

			if (result?.order) {
				const fetchedOrder = result.order;
				setOrderData(fetchedOrder);

				// ✅ Auto-fill phone input
				const fetchedPhone = fetchedOrder?.address?.phone || '';
				setForm(prev => ({ ...prev, phone: fetchedPhone }));

				toast.success('Order found successfully!', { autoClose: 1500 });
			} else {
				setOrderData(null);
				toast.error('Order not found.');
			}
		} catch (err: any) {
			toast.error(err?.data?.message || 'Failed to fetch order');
			setOrderData(null);
		}
	};

	return (
		<>
			<OrderTrackTop setForm={setForm} form={form} onSubmit={handleSubmit} />

			{(isFetching || isTracking) && (
				<p className='text-center py-10 text-gray-500'>
					Loading order details...
				</p>
			)}

			{!isFetching && orderData && <OrderTrackBottom orderData={orderData} />}

			{!isFetching && !orderData && !isTracking && (
				<p className='text-center py-10 text-gray-500'>
					Enter an Order ID or Phone Number to see details.
				</p>
			)}

			{!isFetching && isError && (
				<p className='text-center py-10 text-red-500 font-medium'>
					Could not find order. Please check your input.
				</p>
			)}
		</>
	);
};

export default OrderTrackCompo;

////// v2
// 'use client';

// import { useEffect, useState } from 'react';
// import { OrderTrackBottom, OrderTrackTop } from '@/components/orderTrackCompo';
// import { useGetByIdQuery } from '@/store/services/commonApi';
// import { useSearchParams } from 'next/navigation';
// import { toast } from 'react-toastify';

// const OrderTrackCompo = () => {
// 	const params = useSearchParams();
// 	const initialOrderId = params?.get('orderId') || ''; // ✅ Safe access
// 	console.log('order id after redirect:', initialOrderId);
// 	const [orderData, setOrderData] = useState<any>(null);
// 	const [form, setForm] = useState({
// 		orderId: initialOrderId,
// 		phone: orderData?.address?.phone || '',
// 	});

// 	// 🧩 Fetch order by ID when available
// 	const {
// 		data: orderTrack,
// 		isFetching,
// 		isError,
// 		refetch,
// 	} = useGetByIdQuery(
// 		{ path: 'orders', id: form.orderId },
// 		{ skip: !form.orderId }
// 	);
// 	console.log('order data:', orderTrack);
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
// 			await refetch(); // ✅ Force manual refetch
// 		} catch (err) {
// 			toast.error('Failed to fetch order. Please try again.');
// 		}
// 	};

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
