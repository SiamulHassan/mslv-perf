'use client';
import { Flex, PrimaryText, SecondaryText } from '@/components/reusables';
import { ChevronDown, Truck } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const ActionButtons = ({ scrolled }: any) => {
	const [languageOpen, setLanguageOpen] = useState(false);
	const [currencyOpen, setCurrencyOpen] = useState(false);

	return (
		<Flex className='items-center space-x-6 justify-self-end'>
			{/* Order Tracking */}
			<Link href={'/order-track'} target='_blank'>
				<button
					className={`flex items-center gap-2 text-sm font-medium cursor-pointer ${
						scrolled ? 'text-white' : 'text-categroyMenu'
					}  transition-colors duration-200`}
				>
					<Flex className='justify-center items-center w-[20px] h-[20px] bg-red-400 rounded-full relative z-50'>
						<span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 z-10'></span>
						<Truck className='w-[12px] h-[12px] text-white' />
					</Flex>
					Order Tracking
				</button>
			</Link>
			<div className='h-[65%] border-r border-textGray'></div>

			{/* Currency Dropdown */}
			<div className='relative'>
				<button
					onMouseMove={() => setCurrencyOpen(true)}
					onMouseLeave={() => setCurrencyOpen(false)}
					className={`flex items-center gap-1 text-sm font-medium cursor-pointer ${
						scrolled ? 'text-white' : 'text-categroyMenu'
					} transition-colors duration-200`}
				>
					{/* <span className='w-4 h-3 bg-green-600 rounded-sm mr-1'></span> */}
					BDT ৳
					<ChevronDown
						size={14}
						className={`transition-transform duration-200 ${
							currencyOpen ? 'rotate-180' : ''
						}`}
					/>
				</button>

				{currencyOpen && (
					<div
						onMouseOver={() => setCurrencyOpen(true)}
						onMouseLeave={() => setCurrencyOpen(false)}
						className='absolute top-full right-0 w-32 bg-white border border-gray-200 shadow-lg rounded-sm z-50'
					>
						<div className='py-1'>
							<button className='w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-2 cursor-pointer'>
								{/* <span className='w-4 h-3 bg-green-400 rounded-sm'></span> */}
								<PrimaryText>BDT ৳</PrimaryText>
							</button>
							<button className='w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-2 cursor-pointer'>
								{/* <span className='w-4 h-3 bg-blue-600 rounded-sm'></span> */}
								<PrimaryText>USD $</PrimaryText>
							</button>
						</div>
					</div>
				)}
			</div>
			<div className='h-[65%] border-r border-textGray'></div>
			{/* Language Dropdown */}
			<div className='relative'>
				<button
					onMouseOver={() => setLanguageOpen(true)}
					onMouseLeave={() => setLanguageOpen(false)}
					className={`flex items-center gap-1 text-sm font-medium cursor-pointer ${
						scrolled ? 'text-white' : 'text-primaryText'
					}  transition-colors duration-200`}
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
					<div
						onMouseOver={() => setLanguageOpen(true)}
						onMouseLeave={() => setLanguageOpen(false)}
						className='absolute top-full right-0 w-28 bg-white border border-gray-200 shadow-lg rounded-sm z-50'
					>
						<div className='py-1'>
							<button className='w-full text-left px-3 py-2 cursor-pointer hover:bg-gray-50'>
								<PrimaryText>English</PrimaryText>
							</button>
							<button className='w-full text-left px-3 py-2 cursor-pointer hover:bg-gray-50'>
								<PrimaryText>বাংলা</PrimaryText>
							</button>
						</div>
					</div>
				)}
			</div>
		</Flex>
	);
};

export default ActionButtons;
