import Link from 'next/link';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { Flex } from '@/components/reusables';
import { OrderTracking, ReturnFromOrder } from '@/components/orderTrackCompo';

const OrderTrackBottom = ({ orderData }: any) => {
	// ✅ formatters
	const formatDate = (date?: string) =>
		date ? new Date(date).toLocaleDateString() : '--';

	const truncate = (str: string, max: number = 10) =>
		str?.length > max ? str.substring(0, max) + '…' : str;

	const orderDetailsHead = [
		{
			name: 'Order ID',
			value: (
				<span title={orderData?.id || 'N/A'}>
					{truncate(orderData?.id ?? 'N/A')}
				</span>
			),
		},
		{ name: 'Order Date', value: formatDate(orderData?.orderDate) },
		{ name: 'Number of Items', value: orderData?.items?.length ?? '--' },
		{
			name: 'Status',
			value: orderData?.status?.replace(/-/g, ' ') ?? '--',
		},
	];

	return (
		<section className='py-20 lg:w-[850px] m-auto font-primaryFont'>
			<Link href='#' className='font-semibold text-3xl flex items-center gap-0'>
				<RiArrowLeftSLine className='text-5xl text-[#00000088]' /> Order Details
			</Link>

			<div className='mt-5 bg-white rounded-3xl shadow-3xl'>
				{/* Summary Head */}
				<Flex className='flex-wrap md:flex-nowrap sm:items-center gap-5 sm:gap-10 p-10'>
					{orderDetailsHead.map((item, i) => (
						<ul key={i}>
							<li className='font-normal text-[12px] text-orderTrackSubColor'>
								{item.name}
							</li>
							<li className='font-semibold text-sm text-orderTrackMainColor'>
								{item.value}
							</li>
						</ul>
					))}
				</Flex>

				{/* Order progress */}
				<OrderTracking orderData={orderData} />

				{/* Return section */}
				<ReturnFromOrder orderData={orderData} />

				{/* Delivery info */}
				<div className='px-10 pb-7'>
					<h4 className='font-semibold text-gray-800 mb-3'>
						Delivery Information
					</h4>
					<div>
						<p className='text-sm font-medium text-primaryTextColor'>
							Delivery Company
						</p>
						<p className='text-sm text-gray-900 mt-1'>
							{orderData?.deliveryCompany ?? '--'}
						</p>
					</div>
					<div className='mt-2'>
						<p className='text-sm font-medium text-primaryTextColor'>
							Tracking URL
						</p>
						<Link
							href={orderData?.trackingUrl || '#'}
							target='_blank'
							className='text-gray-900 text-sm mt-1 break-all'
						>
							{orderData?.trackingUrl ?? '--'}
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
};

export default OrderTrackBottom;

// const OrderTrackBottom = ({ orderData }: any) => {
// 	// console.log(orderData)
// 	// /
// 	const orderDetailsHead = [
// 		{ name: 'Order ID', value: orderData?.trackingNumber || 'N/A' },
// 		{
// 			name: 'Order Date',
// 			value: new Date(orderData?.orderDate).toLocaleDateString() || 'N/A',
// 		},
// 		{ name: 'Number of items', value: orderData?.items?.length || 'N/A' },
// 		{ name: 'Status', value: orderData?.status || 'N/A' },
// 	];

// 	return (
// 		<section className='py-20 lg:w-[850px] m-auto font-primaryFont'>
// 			<Link href='#' className='font-semibold text-3xl flex items-center gap-0'>
// 				{' '}
// 				<RiArrowLeftSLine className='text-5xl text-[#00000088]' /> Order Details
// 			</Link>

// 			<div className='mt-5 bg-[#fff] rounded-3xl shadow-3xl'>
// 				<Flex className='flex-wrap md:flex-nowrap sm:items-center gap-5 sm:gap-10 p-10'>
// 					{orderDetailsHead.map((item, i) => (
// 						<ul key={i}>
// 							<li className='font-normal text-[12px] text-orderTrackSubColor'>
// 								{item.name}
// 							</li>
// 							<li className='font-semibold text-sm text-orderTrackMainColor'>
// 								{item.value}
// 							</li>
// 						</ul>
// 					))}
// 				</Flex>

// 				<OrderTracking orderData={orderData} />

// 				<ReturnFromOrder orderData={orderData} />
//         <div className='px-10 pb-7'>
// 					<h4 className='font-semibold text-gray-800 mb-3'>
// 						Delivery Information
// 					</h4>
// 					<div>
// 						<p className='text-sm font-medium text-primaryTextColor'>
// 							Delivery Company
// 						</p>
// 						<p className='text-sm text-gray-900 mt-1'>
// 							{orderData?.deliveryCompany ? orderData?.deliveryCompany : 'N/A'}
// 						</p>
// 					</div>
// 					<div className='mt-2'>
// 						<p className='text-sm font-medium text-primaryTextColor'>
// 							Tracking Url
// 						</p>
// 						<Link
// 							href={orderData?.trackingUrl || '/'}
// 							target='_blank'
// 							className='text-gray-900 text-sm mt-1'
// 						>
// 							{orderData?.trackingUrl ? orderData?.trackingUrl : 'N/A'}
// 						</Link>
// 					</div>
// 				</div>
// 			</div>
// 		</section>
// 	);
// };

// export default OrderTrackBottom;
