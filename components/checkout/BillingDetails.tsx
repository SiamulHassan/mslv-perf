import React from 'react';
import { Flex, Forminput } from '@/components/reusables';

type BillingDetailsProps = {
	setFormData?: (data: {
		fullName: string;
		mobile: string;
		email: string;
		district: string;
		thana: string;
		area: string;
		address: string;
		notes: string;
	}) => void;
	formData: {
		fullName: string;
		mobile: string;
		email: string;
		district: string;
		thana: string;
		area: string;
		address: string;
		notes: string;
	};
};

const BillingDetails = ({ setFormData, formData }: BillingDetailsProps) => {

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
						onChange={e => setFormData?.({ ...formData, fullName: e.target.value })}
						required
						placeholder='Enter Your Full Name'
					/>

					<Forminput
						labelText='Mobile'
						type='text'
						name='mobile'
						value={formData.mobile}
						onChange={e => setFormData?.({ ...formData, mobile: e.target.value })}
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
					onChange={e => setFormData?.({ ...formData, email: e.target.value })}
					placeholder='yourmail@gmail.com'
				/>

				{/* district and thana */}
				<Flex className='lg:gap-10 py-5 flex-col lg:flex-row'>
					<Forminput
						labelText='District'
						type='text'
						name='district'
						value={formData.district}
						onChange={e => setFormData?.({ ...formData, district: e.target.value })}
						required
						placeholder='Select Your District'
					/>

					<Forminput
						labelText='Thana'
						type='text'
						name='thana'
						value={formData.thana}
						onChange={e => setFormData?.({ ...formData, thana: e.target.value })}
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
					onChange={e => setFormData?.({ ...formData, area: e.target.value })}
					required
					placeholder='Enter Your Place Name'
				/>

				<div className='relative mt-10'>
					<label htmlFor='address' className='absolute top-[-30px] left-1'>
						Address
					</label>
					<textarea
						id='address'
						value={formData.address}
						onChange={e => setFormData?.({ ...formData, address: e.target.value })}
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
						value={formData.notes}
						onChange={e => setFormData?.({ ...formData, notes: e.target.value })}
						className='w-full h-[100px] px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-2xl placeholder-gray-300'
					/>
				</div>
			</form>
		</section>
	);
};

export default BillingDetails;
