'use client';

import { User } from 'lucide-react';

export default function CustomerInfo() {
	return (
		<div className='bg-box rounded-2xl shadow-md p-4 mx-auto'>
			{/* Header */}
			<div className='flex flex-col lg:flex-row justify-between items-start lg:items-center py-6 px-10 gap-4'>
				{/* Customer Info */}
				<div className='flex flex-col gap-2 justify-center items-center'>
					<div className='p-4 w-18 h-18 flex items-center justify-center bg-gray-100 rounded-full'>
						<User size={30} className='text-primaryTextColor' />
					</div>
					<div className='flex flex-col justify-center items-center'>
						<h2 className='text-xl md:text-2xl font-semibold text-primaryTextColor'>
							Customer Name
						</h2>
						<p className='text-sm text-gray-500'>ID: #10001</p>
					</div>
				</div>

				{/* Action Buttons */}
				<div className='flex gap-2'>
					<button className='bg-green-100 text-green-700 px-4 py-1.5 rounded-md text-sm font-medium border border-doneColor'>
						Active
					</button>
					<button className='bg-gray-100 text-gray-700 px-4 py-1.5 rounded-md text-sm font-medium border border-gray-200'>
						Block
					</button>
					<button className='bg-gray-100 text-gray-700 px-4 py-1.5 rounded-md text-sm font-medium border border-gray-200'>
						Edit
					</button>
				</div>
			</div>

			{/* Address Section */}
			<div className='border border-gray-300 rounded-lg overflow-hidden'>
				{/* Address Header */}
				<div className='bg-gray-100 px-4 py-2 border-b border-gray-300'>
					<h3 className='font-semibold text-black text-center'>Address</h3>
				</div>

				{/* Two-Sided Data */}
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-0'>
					{/* Left Side */}
					<div className='border-r border-gray-300 lg:pr-6 divide-y divide-gray-300 font-semibold'>
						<p className='px-4 py-2 text-base text-gray-800'>
							<span>Mobile:</span> 01 222 333 444
						</p>
						<p className='px-4 py-2 text-base text-gray-800'>
							<span>Thana:</span> Chittagong
						</p>
						<p className='px-4 py-2 text-base text-gray-800'>
							<span>Block/Sector:</span> 07
						</p>
						<p className='px-4 py-2 text-base text-gray-800'>
							<span>House:</span> 23
						</p>
						<p className='px-4 py-2 text-base text-gray-800'>
							<span>Email:</span> customeremail@gmail.com
						</p>
					</div>

					{/* Right Side */}
					<div className='lg:pl-6 divide-y divide-commonBorderColor font-semibold'>
						<p className='px-4 py-2 text-base text-primaryTextColor'>
							<span>District:</span> Chittagong
						</p>
						<p className='px-4 py-2 text-base text-primaryTextColor'>
							<span>Bazar:</span> Chittagong
						</p>
						<p className='px-4 py-2 text-base text-primaryTextColor'>
							<span>Road:</span> 09
						</p>
						<p className='px-4 py-2 text-base text-primaryTextColor'>
							<span>Village:</span> Chittagong
						</p>
						<p className='px-4 py-2 text-base text-primaryTextColor'>
							<span>Grade:</span> A+
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
