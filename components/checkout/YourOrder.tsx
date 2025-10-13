import React from 'react';
import { Flex, Forminput } from '@/components/reusables';
import { OrderSingleCart } from './index';
import { useSelector } from 'react-redux';
import {
	useAddCouponMutation,
	useGetAllQuery,
	usePostMutation,
} from '@/store/services/commonApi';
import { TAKA } from '@/lib/constants';

type YourOrderProps = {
	setcouponData?: (data: { coupon: string }) => void;
	cuponData: { coupon: string };
	setIsAgreed?: (value: boolean) => void;
	isAgreed?: boolean;
	setSelectedMethod?: (method: string) => void;
	selectedMethod?: string;
	handleConfirm?: any;
	allCartData?: any;
	setCartCalc?: any;
	cartCalc?: any;
	ispiner?: boolean;
};

const YourOrder = ({
	allCartData,
	setcouponData,
	cuponData,
	handleConfirm,
	selectedMethod,
	setSelectedMethod,
	isAgreed,
	setIsAgreed,
	setCartCalc,
	cartCalc,
	ispiner
}: YourOrderProps) => {
	// const [addCoupon] = useAddCouponMutation()

	const [addCoupon, { isLoading }] = usePostMutation();

	const cartData = useSelector((state: any) => state.cart);
	// console.log(cartData);
	const handleApplyCoupon = async (e: any) => {
		e.preventDefault();
		if (!cuponData.coupon) return;
		const res: any = await addCoupon({
			path: 'orders/cart-total',
			body: {
				couponId: cuponData.coupon,
				shipping: 0,
				items: cartData.items,
			},
		});
		// console.log('res::::::', res);
		// console.log('res discount::::::', res.discount);
		setCartCalc({
			discount: res?.data?.discount,
			total: res.data.total,
			couponCode: res?.data?.coupon,
		});
	};

	return (
		<section>
			<h4 className='font-normal text-2xl text-[#000000e3]'>Your Order</h4>
			<form className='w-full mt-2 bg-white rounded-4xl shadow-xl p-8 ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0]'>
				{allCartData.items?.map((items: any) => (
					<OrderSingleCart
						key={items.id}
						id={items?.id.toString()}
						name={items?.name}
						img={items?.img}
						size={items?.size}
						color={items?.color}
						price={items?.price}
						qty={items?.qty}
					/>
				))}

				<Flex className='justify-between pb-3 mt-8 border-b-2 border-[#ededed]'>
					<h3>Subtotal</h3>
					<p>
						{TAKA}
						{allCartData?.subTotal}
					</p>
				</Flex>

				{/* Coupon Code */}
				<Flex className='items-end gap-2'>
					<Forminput
						labelText='Coupon Code'
						type='text'
						name='coupon'
						value={cuponData.coupon}
						onChange={(e: any) =>
							setcouponData?.({ ...cuponData, coupon: e.target.value })
						}
						placeholder=''
					/>
					<button
						disabled={isLoading}
						onClick={handleApplyCoupon}
						className={`bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors mb-1 cursor-pointer`}
					>
						{isLoading ? 'Processing...' : 'Apply'}
					</button>
				</Flex>
				{cartCalc?.discount && (
					<Flex className='justify-between pb-3 border-b-2 border-[#ededed] mt-10'>
						<h3>Discount</h3>
						<p>
							{TAKA}
							{cartCalc?.discount && cartCalc?.discount}
						</p>
					</Flex>
				)}
				<Flex className='justify-between pb-3 border-b-2 border-[#ededed] mt-10'>
					<h3>Total</h3>
					<p>
						{TAKA}
						{cartCalc?.total ? cartCalc?.total : allCartData?.total}
					</p>
				</Flex>

				<div className='mt-10'>
					<h2 className='text-lg font-semibold text-gray-800 mb-6'>
						Payment Methods
					</h2>

					{/* Cash on Delivery */}
					<div className='mb-6'>
						<label className='flex items-center space-x-3 cursor-pointer'>
							<input
								type='radio'
								name='payment'
								value='cod'
								checked={selectedMethod === 'cod'}
								onChange={e => setSelectedMethod?.(e.target.value)}
								className='w-4 h-4 text-gray-600'
							/>
							<span className='text-gray-600 text-sm'>Cash on Delivery</span>
						</label>
					</div>

					{/* Payment Options Grid */}
					{/* <Flex className=' flex-wrap gap-3'>
						
						<div
							className={`border rounded-lg p-3 cursor-pointer transition-colors ${
								selectedMethod === 'bkash'
									? 'border-pink-500 bg-pink-50'
									: 'border-gray-300'
							}`}
							onClick={() => setSelectedMethod?.('bkash')}
						>
							<div className='flex items-center justify-center h-8'>
								<span className='text-pink-600 font-bold text-sm'>bKash</span>
							</div>
						</div>

						
						<div
							className={`border rounded-lg p-3 cursor-pointer transition-colors ${
								selectedMethod === 'roket'
									? 'border-orange-500 bg-orange-50'
									: 'border-gray-300'
							}`}
							onClick={() => setSelectedMethod?.('roket')}
						>
							<div className='flex items-center justify-center h-8'>
								<span className='text-orange-600 font-bold text-sm'>রকেট</span>
							</div>
						</div>

						
						<div
							className={`border rounded-lg p-3 cursor-pointer transition-colors ${
								selectedMethod === 'nexus'
									? 'border-purple-500 bg-purple-50'
									: 'border-gray-300'
							}`}
							onClick={() => setSelectedMethod?.('nexus')}
						>
							<div className='flex items-center justify-center h-8'>
								<span className='text-purple-600 font-bold text-sm'>nexus</span>
							</div>
						</div>

					
						<div
							className={`border rounded-lg p-3 cursor-pointer transition-colors ${
								selectedMethod === 'paypal'
									? 'border-blue-500 bg-blue-50'
									: 'border-gray-300'
							}`}
							onClick={() => setSelectedMethod?.('paypal')}
						>
							<div className='flex items-center justify-center h-8'>
								<span className='text-blue-600 font-bold text-sm'>PayPal</span>
							</div>
						</div>

						
						<div
							className={`border rounded-lg p-3 cursor-pointer transition-colors ${
								selectedMethod === 'visa'
									? 'border-blue-500 bg-blue-50'
									: 'border-gray-300'
							}`}
							onClick={() => setSelectedMethod?.('visa')}
						>
							<div className='flex items-center justify-center h-8'>
								<span className='text-blue-600 font-bold text-sm'>VISA</span>
							</div>
						</div>

						
						<div
							className={`border rounded-lg p-3 cursor-pointer transition-colors ${
								selectedMethod === 'mastercard'
									? 'border-red-500 bg-red-50'
									: 'border-gray-300'
							}`}
							onClick={() => setSelectedMethod?.('mastercard')}
						>
							<div className='flex items-center justify-center h-8'>
								<span className='text-red-600 font-bold text-sm'>
									MasterCard
								</span>
							</div>
						</div>
					</Flex> */}

					{/* Terms Checkbox */}
					<div className='my-6'>
						<label className='flex items-start space-x-3 cursor-pointer'>
							<input
								type='checkbox'
								checked={isAgreed}
								onChange={e => setIsAgreed?.(e.target.checked)}
								className='w-4 h-4 mt-0.5 text-green-500 bg-gray-100 border-gray-300 rounded focus:ring-green-500'
							/>
							<span className='text-xs text-gray-500 leading-relaxed'>
								I agree to Terms & Conditions, Refund Policy and Privacy Policy
								of MSLV.
							</span>
						</label>
					</div>

					{/* Confirm Button */}
					<button
						onClick={handleConfirm}
						className={`w-full py-3 rounded-full lg:text-2xl font-normal text-white transition-colors ${isAgreed && selectedMethod
							? 'bg-black hover:bg-gray-800 cursor-pointer'
							: 'bg-gray-400 cursor-not-allowed'
							}`}
						disabled={!isAgreed || !selectedMethod}
					>
						{
							ispiner ? (
								<span className='loader' />
							) : (
								"Confirm"
							)
						}
					</button>
				</div>
			</form>
		</section>
	);
};

export default YourOrder;
