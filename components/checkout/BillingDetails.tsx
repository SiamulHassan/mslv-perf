'use client';
import React from 'react';
import { Flex, Forminput } from '@/components/reusables';

type Props = {};

const BillingDetails = (props: Props) => {
	const [formData, setFormData] = React.useState({
		fullName: '',
		mobile: '',
		email: '',
		district: '',
		thana: '',
		area: '',
		address: '',
		notes: '',
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	return (
		<section className='w-full lg:w-fit'>
			<h4 className='font-normal text-2xl text-[#000000e3]'>Billing Details</h4>
			<form className='w-full mt-2 bg-white rounded-xl shadow-xl p-8 border border-[#ededed]'>
				<Flex className='flex-col lg:flex-row lg:gap-10 mb-5'>
					<Forminput
						labelText='Full Name'
						type='text'
						name='fullName'
						value={formData.fullName}
						onChange={handleChange}
						required
						placeholder='Enter Your Full Name'
					/>

					<Forminput
						labelText='Mobile'
						type='text'
						name='mobile'
						value={formData.mobile}
						onChange={handleChange}
						required
						placeholder='01 222 333 444'
					/>
				</Flex>

				{/* email */}
				<Forminput
					labelText='Email'
					type='email'
					name='email'
					value={formData.email}
					onChange={handleChange}
					placeholder='yourmail@gmail.com'
				/>

				{/* district and thana */}
				<Flex className='lg:gap-10 py-5 flex-col lg:flex-row'>
					<Forminput
						labelText='District'
						type='text'
						name='district'
						value={formData.district}
						onChange={handleChange}
						required
						placeholder='Select Your District'
					/>

					<Forminput
						labelText='Thana'
						type='text'
						name='thana'
						value={formData.thana}
						onChange={handleChange}
						required
						placeholder='Select Your Thana'
					/>
				</Flex>

				{/* area */}
				<Forminput
					labelText='Area'
					type='text'
					name='area'
					value={formData.area}
					onChange={handleChange}
					required
					placeholder='Enter Your Place Name'
				/>

				<div className='relative mt-10'>
					<label htmlFor='address' className='absolute top-[-30px] left-1'>
						Address
					</label>
					<textarea
						id='address'
						placeholder='Enter your full address or sector/block/road/house no'
						className='w-full h-[130px] px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-2xl placeholder-gray-300'
					/>
				</div>

				<div className='relative mt-10'>
					<label
						htmlFor='additionalNotes'
						className='absolute top-[-30px] left-1'
					>
						Notes
					</label>
					<textarea
						id='additionalNotes'
						className='w-full h-[100px] px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-2xl placeholder-gray-300'
					/>
				</div>
			</form>
		</section>
	);
};

export default BillingDetails;
