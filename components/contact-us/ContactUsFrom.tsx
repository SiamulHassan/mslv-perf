'use client';
import React, { useEffect } from 'react';
import { Flex, Forminput } from '@/components/reusables';
import Aos from 'aos';
import { usePostMutation } from '@/store/services/commonApi';
import { toast } from 'react-toastify';

const ContactUsFrom = () => {
	const [trigger, result] = usePostMutation();
	const [formData, setFormData] = React.useState({
		name: '',
		phone: '',
		email: '',
		message: '',
	});

	const handleChange = (e: React.ChangeEvent<any>) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};
	// submit
	const handleSubmitForm = (e: any) => {
		e.preventDefault();
		trigger({
			path: 'contact-forms',
			body: {
				...formData,
			},
		});
	};
	useEffect(() => {
		Aos.init({
			duration: 700,
			once: true,
		});
		Aos.refresh();
	}, []);
	useEffect(() => {
		if (result.isSuccess) {
			toast.success('Form submitted');
		}
		if (result.isError) {
			toast.error('Form not submitted');
		}
	}, [result]);
	return (
		<form
			data-aos='fade-left'
			className='w-full md:w-[600px] px-6 py-8 rounded-2xl shadow-[4px_4px_10px_#d765f388] bg-[#fff]'
		>
			<Forminput
				type='text'
				name='name'
				value={formData.name}
				onChange={handleChange}
				required
				placeholder='Name'
			/>

			<Forminput
				type='number'
				name='phone'
				value={formData.phone}
				onChange={handleChange}
				required
				placeholder='Mobile Number'
			/>

			<Forminput
				type='email'
				name='email'
				value={formData.email}
				onChange={handleChange}
				required
				placeholder='Email'
			/>

			<div className='relative mt-5'>
				<textarea
					name='message'
					value={formData?.message}
					onChange={handleChange}
					id='additionalNotes'
					placeholder='Message'
					className='w-full h-[200px] px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-2xl placeholder-gray-300'
				/>
			</div>

			<Flex className='justify-center my-5'>
				<button
					disabled={result.isLoading}
					type='submit'
					onClick={handleSubmitForm}
					className={`px-8 py-1 ${
						result.isLoading ? 'bg-[#333]' : 'bg-[#000]'
					} text-[#fff] rounded-full hover:bg-[#000000d0] cursor-pointer duration-200`}
				>
					{result.isLoading ? 'Submitting...' : 'Send'}
				</button>
			</Flex>
		</form>
	);
};

export default ContactUsFrom;
