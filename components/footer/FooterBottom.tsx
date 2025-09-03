import {
	footerPayments,
	footerSections,
	footerShippings,
} from '@/app/api/fakeApi/footerData';
import React from 'react';
import { Flex } from '@/components/reusables';
import { AiOutlineInstagram } from 'react-icons/ai';
import { FaLinkedin, FaTiktok, FaYoutube } from 'react-icons/fa';
import { RiFacebookCircleFill } from 'react-icons/ri';
type Props = {};

const FooterBottom = (props: Props) => {
	const socialSection = footerSections.find(
		section => section.title === 'SOCIAL LINKS'
	);

	const icons = [
		{ Icon: RiFacebookCircleFill },
		{ Icon: FaYoutube },
		{ Icon: FaTiktok },
		{ Icon: FaLinkedin },
		{ Icon: AiOutlineInstagram },
	];

	return (
		<div className='flex flex-col md:flex-row justify-evenly items-start lg:items-center gap-4 py-4 text-gray-400 text-sm'>
			<div className='flex flex-col items-start gap-1'>
				<span className='font-semibold text-white'>Shipping System:</span>
				<Flex className='gap-3 lg:ml-4'>
					<a href="#" className='bg-[#ffffff] px-2'>
						<img
							loading='lazy'
							referrerPolicy='no-referrer'
							src={'https://pathao.com/bn/wp-content/uploads/sites/6/2019/02/Pathao_Logo-.svg'}
							alt='shipping'
							className='w-[70px] h-full'
						/>
					</a>
					<a href='#'>
						<img
							loading='lazy'
							referrerPolicy='no-referrer'
							src={'/locals/shippingSystem.png'}
							alt='shipping'
							className='h-[30px]'
						/>
					</a>
					{/* {footerShippings.map((src, i) => (
          ))} */}
				</Flex>
			</div>

			<Flex className='flex-col items-start gap-2'>
				<span className='font-semibold text-white'>Payment Method:</span>
				<Flex className='flex-wrap gap-2'>
					<div className='bg-white w-[60px] h-[35px] px-2 rounded-md flex justify-center items-center'>
						<img
							src='/locals/bkash.png'
							alt='bkash'
							className='w-full h-full object-contain'
						/>
					</div>
					<div className='bg-white w-[60px] h-[35px] px-2  rounded-md flex justify-center items-center'>
						<img
							src='/locals/nagad.svg'
							alt='nagad'
							className='w-full h-full object-contain'
						/>
					</div>
					<div className='bg-white w-[60px] h-[35px] px-2  rounded-md flex justify-center items-center'>
						<img
							src='/locals/rocket.png'
							alt='rocket'
							className='w-full h-full object-contain'
						/>
					</div>
					<div className='bg-white w-[60px] h-[35px] px-2  rounded-md flex justify-center items-center'>
						<img
							src='/locals/ddbl.webp'
							alt='rocket'
							className='w-full h-full object-contain'
						/>
					</div>
					<div className='bg-white w-[60px] h-[35px] px-2  rounded-md flex justify-center items-center'>
						<img
							src='/locals/visa-logo.png'
							alt='rocket'
							className='w-full h-full object-contain'
						/>
					</div>

					{/* {footerPayments.map((src, i) => (
          ))} */}
				</Flex>
			</Flex>

			<div className='flex flex-col items-start gap-2'>
				<span className='font-semibold text-white'>Our Social Links:</span>
				<Flex className='flex-wrap items-center gap-3'>
					{icons.map((item, index) => (
						<a href='#' key={index} className='rounded-sm border border-[#ffffff] text-xl text-[#fff] p-1'>
							<item.Icon />
						</a>
					))}
					{/* {socialSection?.links.map((link, i) => ( */}
					{/* // ))} */}
				</Flex>
			</div>
		</div>
	);
};

export default FooterBottom;
