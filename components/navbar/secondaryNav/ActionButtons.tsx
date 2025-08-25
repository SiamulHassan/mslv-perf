'use client';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const ActionButtons = () => {
	const [languageOpen, setLanguageOpen] = useState(false);
	const [currencyOpen, setCurrencyOpen] = useState(false);

	return (
		<div className='flex items-center space-x-4 justify-self-end'>
			{/* Order Tracking */}
			<button className='flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-teal-600 transition-colors duration-200'>
				<div className='w-2 h-2 bg-red-500 rounded-full'></div>
				Order Tracking
			</button>

			{/* Currency Dropdown */}
			<div className='relative'>
				<button
					onClick={() => setCurrencyOpen(!currencyOpen)}
					className='flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-teal-600 transition-colors duration-200'
				>
					<span className='w-4 h-3 bg-green-600 rounded-sm mr-1'></span>
					BDT ৳
					<ChevronDown
						size={14}
						className={`transition-transform duration-200 ${
							currencyOpen ? 'rotate-180' : ''
						}`}
					/>
				</button>

				{currencyOpen && (
					<div className='absolute top-full right-0 mt-1 w-32 bg-white border border-gray-200 shadow-lg rounded-sm z-50'>
						<div className='py-1'>
							<button className='w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2'>
								<span className='w-4 h-3 bg-green-600 rounded-sm'></span>
								BDT ৳
							</button>
							<button className='w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2'>
								<span className='w-4 h-3 bg-blue-600 rounded-sm'></span>
								USD $
							</button>
							<button className='w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2'>
								<span className='w-4 h-3 bg-red-600 rounded-sm'></span>
								EUR €
							</button>
						</div>
					</div>
				)}
			</div>

			{/* Language Dropdown */}
			<div className='relative'>
				<button
					onClick={() => setLanguageOpen(!languageOpen)}
					className='flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-teal-600 transition-colors duration-200'
				>
					ENG
					<ChevronDown
						size={14}
						className={`transition-transform duration-200 ${
							languageOpen ? 'rotate-180' : ''
						}`}
					/>
				</button>

				{languageOpen && (
					<div className='absolute top-full right-0 mt-1 w-28 bg-white border border-gray-200 shadow-lg rounded-sm z-50'>
						<div className='py-1'>
							<button className='w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50'>
								English
							</button>
							<button className='w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50'>
								বাংলা
							</button>
							<button className='w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50'>
								العربية
							</button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default ActionButtons;
