'use client';

import LogoDark from '@/components/icons/LogoDark';

export default function UserLogin() {
	return (
		<div className='flex items-center justify-center min-h-screen bg-white'>
			{/* Content Wrapper */}
			<div className='flex flex-col items-center space-y-8 w-full px-4'>
				{/* Logo */}
				<div className='flex items-center justify-center'>
					<LogoDark className='h-12 text-black' />
				</div>

				{/* User Login Box */}
				<div className='bg-white rounded-lg shadow-md border px-8 py-10 text-center w-full max-w-md'>
					<h2 className='text-2xl md:text-3xl font-medium text-gray-800 mb-8'>
						User
					</h2>

					{/* Form Fields */}
					<div className='flex flex-col space-y-5'>
						{/* Email / Mobile */}
						<input
							type='text'
							placeholder='Email / Mobile'
							className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-gray-700 placeholder-gray-400'
						/>

						{/* Password */}
						<div className='flex flex-col space-y-2'>
							<input
								type='password'
								placeholder='Password'
								className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-gray-700 placeholder-gray-400'
							/>
							<div className='flex justify-end'>
								<button className='bg-black cursor-pointer text-white px-6 py-2 rounded-full shadow hover:opacity-90 transition text-sm'>
									Send
								</button>
							</div>
						</div>

						{/* OTP */}
						<input
							type='text'
							placeholder='OTP'
							className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-gray-700 placeholder-gray-400'
						/>

						{/* Login Button */}
						<button className='w-full cursor-pointer bg-black text-white py-2 rounded-full shadow hover:opacity-90 transition'>
							Login
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
