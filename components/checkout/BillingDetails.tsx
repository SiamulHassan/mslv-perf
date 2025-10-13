import React, { useMemo } from 'react';
import { Flex, Forminput } from '@/components/reusables';
import { locationData } from '@/app/api/fakeApi/locationData';

type Address = {
	name: string;
	phone: string;
	email: string;
	district: string;
	thana: string;
	area: string;
	address: string;
	notes: string;
};

type BillingDetailsProps = {
	setAddress?: (address: Address) => void;
	address: Address;
	errors?: any;
};

const BillingDetails = ({ setAddress, address, errors = {} }: BillingDetailsProps) => {

	// Get district options
	const districtOptions = useMemo(() => {
		return locationData.districts.map(district => ({
			value: district.name,
			label: district.name
		}));
	}, []);

	// Get division options based on selected district
	const divisionOptions = useMemo(() => {
		if (!address.district) return [];

		const selectedDistrict = locationData.districts.find(
			district => district.name === address.district
		);

		return selectedDistrict?.thanas.map((division: any) => ({
			value: division.name,
			label: division.name
		})) || [];
	}, [address.district]);

	// Handle district change - reset thana when district changes
	const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setAddress?.({
			...address, // Keep all existing address fields
			district: e.target.value,
			thana: '' // Reset thana when district changes
		});
	};

	// Handle thana change
	const handleThanaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setAddress?.({
			...address,
			thana: e.target.value
		});
	};

	return (
		<section className='w-full lg:w-fit'>
			<h4 className='font-normal text-2xl text-[#000000e3]'>Billing Details</h4>
			<form className='w-full mt-2 bg-white rounded-xl shadow-xl p-8 border border-[#ededed]'>
				<Flex className='flex-col lg:flex-row lg:gap-10 mb-5'>
					<div className='w-full'>
						<Forminput
							labelText='Full Name'
							type='text'
							name='fullName'
							value={address.name}
							onChange={(e: any) => setAddress?.({ ...address, name: e.target.value })}
							required
							placeholder='Enter Your Full Name'
						/>
						{errors.name && (
							<p className='text-sm text-red-500 mt-1'>{errors.name}</p>
						)}
					</div>

					<div className='w-full'>
						<Forminput
							labelText='Mobile'
							type='number'
							name='mobile'
							value={address.phone}
							onChange={(e: any) => {
								const value = e.target.value;
								if (/^\d{0,11}$/.test(value)) {
									setAddress?.({ ...address, phone: value });
								}
							}}
							// onChange={(e: any) => setAddress?.({ ...address, phone: e.target.value })}
							required
							placeholder='01 222 333 444'
						/>
						{errors.phone && (
							<p className='text-sm text-red-500 mt-1'>{errors.phone}</p>
						)}
					</div>
				</Flex>
				{/* email */}
				<Forminput
					labelText='Email'
					type='email'
					name='email'
					value={address.email}
					onChange={(e: any) => setAddress?.({ ...address, email: e.target.value })}
					placeholder='yourmail@gmail.com'
				/>

				{/* district and thana */}
				<Flex className='lg:gap-10 py-5 flex-col lg:flex-row'>
					<div className='w-full'>
						<Forminput
							labelText='District'
							name='district'
							value={address.district}
							onChange={handleDistrictChange}
							required
							placeholder='Select Your District'
							variant='select'
							options={districtOptions}
						/>
						{errors.district && (
							<p className='text-sm text-red-500 mt-1'>{errors.district}</p>
						)}
					</div>

					<div className='w-full'>
						<Forminput
							labelText='Thana'
							name='thana'
							value={address.thana}
							onChange={handleThanaChange}
							required
							placeholder='Select Your Thana'
							variant='select'
							options={divisionOptions}
							disabled={!address.district} // Disabled until district is selected
						/>
						{errors.thana && (
							<p className='text-sm text-red-500 mt-1'>{errors.thana}</p>
						)}
					</div>
				</Flex>

				{/* area */}
				<div className='w-full'>
					<Forminput
						labelText='Area'
						type='text'
						name='area'
						value={address.area}
						onChange={(e: any) => setAddress?.({ ...address, area: e.target.value })}
						required
						placeholder='Enter Your Place Name'
					/>
					{errors.area && (
						<p className='text-sm text-red-500 mt-1'>{errors.area}</p>
					)}
				</div>

				<div className='relative mt-10'>
					<label htmlFor='address' className='absolute top-[-30px] left-1'>
						Address
					</label>
					<textarea
						id='address'
						value={address.address}
						onChange={(e: any) => setAddress?.({ ...address, address: e.target.value })}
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
						value={address.notes}
						onChange={e => setAddress?.({ ...address, notes: e.target.value })}
						className='w-full h-[100px] px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-2xl placeholder-gray-300'
					/>
				</div>
			</form>
		</section >
	);
};

export default BillingDetails;