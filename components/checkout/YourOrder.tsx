'use client';
import React from 'react';
import { Flex, Forminput } from '@/components/reusables';
import { checkoutData } from '@/app/api/fakeApi/productCartDetails';
import { OrderSingleCart } from './index';

type Props = {};

const YourOrder = (props: Props) => {
	const [formData, setFormData] = React.useState({
		coupon: '',
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	return (
		<div className='grow'>
			<h4 className='font-normal text-2xl text-[#000000e3]'>Your Order</h4>
			<form className='w-full mt-2 bg-white rounded-4xl shadow-xl p-8 ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0]'>
				{checkoutData.map(items => (
					<OrderSingleCart
						key={items.id}
						id={items?.id.toString()}
						title={items?.title}
						image={items?.image}
						size={items?.size}
						color={items?.color}
						price={items?.price}
						quantity={1}
						onIncrease={id => {}}
						onDecrease={id => {}}
						onRemove={id => {}}
					/>
				))}

				<Flex className='justify-between pb-3 mt-8 border-b-2 border-[#ededed]'>
					<h3>Subtotal</h3>
					<p>$1246</p>
				</Flex>

				{/* Coupon */}
				<Forminput
					labelText='Coupon'
					type='text'
					name='coupon'
					value={formData.coupon}
					onChange={handleChange}
					placeholder=''
					className='mt-10'
				/>

				<Flex className='justify-between pb-3 border-b-2 border-[#ededed] mt-10'>
					<h3>Total</h3>
					<p>$1246</p>
				</Flex>
			</form>
		</div>
	);
};

export default YourOrder;
