'use client';

import LogoDark from '@/components/icons/LogoDark';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';

export default function SignInPage() {

	const logSlice = useSelector((state: any) => state.auth);
	const loggedUser = logSlice?.loggedIn === true && logSlice?.token !== null
	console.log(loggedUser);
	const dispatch = useDispatch()

	const handleLogOut = () => {
		dispatch(logout());
	};

	return (
		<div className='flex items-center justify-center min-h-screen bg-white'>
			{/* Content Wrapper */}
			<div className='flex flex-col items-center space-y-8'>
				{/* Logo */}
				<div className='flex items-center justify-center'>
					<LogoDark className='h-12 text-black' />
				</div>

				{/* Sign in Box */}
				<div className='bg-white rounded-lg shadow-md border-2 p-12 text-center  w-[350] md:w-[400px]'>
					<Link href={'/'}>
						<p className='text-start'>← Go Back</p>
					</Link>

					<h2 className='text-3xl font-medium text-gray-800 my-8'>
						{
							loggedUser ? 'Sign Out' : 'Sign in'
						}
					</h2>

					{
						loggedUser ? (
							<button
								onClick={handleLogOut}
								className='w-full cursor-pointer bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 btn text-white py-2 rounded-full shadow hover:opacity-90 transition'>
								Log Out
							</button>
						) : (
							<div className='flex flex-col justify-center items-center space-y-4 gap-4 text-lg font-medium'>
								{/* Admin button */}
								<Link className='w-full' href={'/admin-login'}>
									<button className='w-full cursor-pointer bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 btn text-white py-2 rounded-full shadow hover:opacity-90 transition'>
										Admin
									</button>
								</Link>

								{/* User button */}
								<Link className='w-full' href={'/user-login'}>
									<button className='w-full cursor-pointer btn border-2 border-gray-400 text-gray-700 py-2 rounded-full hover:bg-gray-100 transition'>
										User
									</button>
								</Link>
							</div>
						)
					}
				</div>
			</div>
		</div>
	);
}
