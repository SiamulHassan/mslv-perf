'use client';
import Link from 'next/link';
import React, { useState } from 'react';
import {
	FaFacebookMessenger,
	FaWhatsapp,
	FaPhoneAlt,
	FaTimes,
} from 'react-icons/fa';
import { LuPlus } from 'react-icons/lu';

const FloatingManu = () => {
	const [open, setOpen] = useState(false);
	console.log(open);

	return (
		<div className='fixed bottom-10 right-10 flex flex-col items-center gap-3 z-[1000] '>
			{/* Extra buttons with smooth animations */}
			<div
				className={`flex flex-col gap-3 transition-all duration-300 ease-out transform ${open
					? 'opacity-100 translate-y-0 scale-100'
					: 'opacity-0 translate-y-4 scale-95 pointer-events-none'
					}`}
			>
				<a target='_blank' href={"https://www.messenger.com"}>
					<button
						className={`p-2 rounded-full bg-[#0084FF] flex items-center justify-center shadow-lg text-white cursor-pointer transition-all duration-200 hover:scale-110 ${open ? 'animate-fadeInUp' : ''}`}
						style={{ animationDelay: '100ms' }}
					>
						<FaFacebookMessenger className='text-lg lg:text-2xl' />
					</button>
				</a>

				<a target='_blank' href={"https://www.whatsapp.com"}>
					<button
						className={`p-2 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg text-white cursor-pointer transition-all duration-200 hover:scale-110 ${open ? 'animate-fadeInUp' : ''
							}`}
						style={{ animationDelay: '200ms' }}
					>
						<FaWhatsapp className='text-lg lg:text-2xl' />
					</button>
				</a>
			</div>

			{/* Main profile button with rotation animation */}
			<button
				onClick={() => setOpen(!open)}
				className={`p-2 text-[#f7f7f7] rounded-full shadow-xl bg-gradient-to-br from-teal-400 to-teal-800 cursor-pointer transition-all duration-300 ease-out hover:scale-105 ${open ? 'rotate-45' : 'rotate-0'
					}`}
			>
				<LuPlus className='text-lg lg:text-3xl transition-transform duration-300' />
			</button>

			<style jsx>{`
				/* No additional styles needed - using only Tailwind classes */
			`}</style>
		</div>
	);
};

export default FloatingManu;
