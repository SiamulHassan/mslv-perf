'use client';

import LogoDark from '@/components/icons/LogoDark';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login as loginAction } from '../../app/store/slices/authSlice';
import { useLoginMutation } from '@/app/store/services/authApi';

export default function AdminLogin() {
	const dispatch = useDispatch();
	const [form, setForm] = useState({
		email: '',
		password: '',
	});

	const [login, result] = useLoginMutation();

	const handleSubmit = async (e: any) => {
		e.preventDefault();
		console.log(form);
		try {
			const response = await login({
				email: form.email,
				password: form.password,
			}).unwrap();

			if (response) {
				dispatch(loginAction(response));
			}
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div className='flex items-center justify-center min-h-screen bg-box'>
			{/* Content Wrapper */}
			<div className='flex flex-col items-center space-y-8 w-full px-4'>
				{/* Logo */}
				<div className='flex items-center justify-center'>
					<LogoDark className='h-12 text-primaryTextColor' />
				</div>

				{/* Admin Panel Box */}
				<form
					onSubmit={handleSubmit}
					className='bg-box rounded-lg shadow-md border px-8 py-10 text-center w-full max-w-md'
				>
					<h2 className='text-2xl md:text-3xl font-medium text-primaryTextColor mb-12'>
						Admin Panel
					</h2>

					{/* Form Fields */}
					<div className='flex flex-col space-y-6'>
						<input
							type='text'
							onChange={e => setForm({ ...form, email: e.target.value })}
							placeholder='Email / Mobile No'
							className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-commonBorderColor text-primaryTextColor '
						/>

						<input
							type='password'
							onChange={e => setForm({ ...form, password: e.target.value })}
							placeholder='Password'
							className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-commonBorderColor text-primaryTextColor '
						/>

						{/* Forgot Password */}
						<div className='text-left'>
							<a href='#' className='text-lg text-cancelColor hover:underline'>
								Forgot password?
							</a>
						</div>

						{/* Login Button */}
						<button
							disabled={result.isLoading}
							className={`btn cursor-pointer w-28 ${
								result.isLoading ? 'black/95' : 'bg-commonBtnBg'
							} hover:bg-commonBtnBgHover duration-200 text-white py-2 text-lg mx-auto font-medium rounded-full shadow hover:opacity-90 transition`}
						>
							{result.isLoading ? 'Login...' : 'Login'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
