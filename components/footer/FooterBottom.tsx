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
		{ Icon: RiFacebookCircleFill, link: 'https://www.facebook.com' },
		{ Icon: FaYoutube, link: 'https://www.youtube.com' },
		{ Icon: FaTiktok, link: 'https://www.tiktok.com' },
		{ Icon: FaLinkedin, link: 'https://www.linkedin.com' },
		{ Icon: AiOutlineInstagram, link: 'https://www.instagram.com' },
	];

	return (
		<div className='flex flex-col md:flex-row justify-evenly items-start lg:items-center gap-4 py-4 text-gray-400 text-sm'>
			<div className='flex flex-col items-start gap-1'>
				<span className='font-semibold text-white'>Shipping System:</span>
				<Flex className='gap-3 items-stretch lg:ml-4'>
					{
						footerShippings.map((src) => (
							<a key={src.id} href={src.link} className='bg-[#fff]'>
								<img
									loading='lazy'
									referrerPolicy='no-referrer'
									src={src.img}
									alt='shipping'
									className='w-[60px] h-[40px]  px-1 object-contain'
								/>
							</a>
						))
					}
				</Flex>
			</div>

			<Flex className='flex-col items-start gap-2'>
				<span className='font-semibold text-white'>Payment Method:</span>
				<Flex className='flex-wrap gap-2'>
					<div className='bg-white w-[60px] h-[35px] px-2 flex justify-center items-center'>
						<img
							src='/locals/bkash.png'
							alt='bkash'
							className='w-full h-full object-contain'
						/>
					</div>
					<div className='bg-white w-[60px] h-[35px] px-2 flex justify-center items-center'>
						<img
							src='/locals/nagad.svg'
							alt='nagad'
							className='w-full h-full object-contain'
						/>
					</div>
					<div className='bg-white w-[60px] h-[35px] px-2 flex justify-center items-center'>
						<img
							src='/locals/rocket.png'
							alt='rocket'
							className='w-full h-full object-contain'
						/>
					</div>
					<div className='bg-white w-[60px] h-[35px] px-2 flex justify-center items-center'>
						<img
							src='/locals/ddbl.webp'
							alt='rocket'
							className='w-full h-full object-contain'
						/>
					</div>
					<div className='bg-white w-[60px] h-[35px] px-2 flex justify-center items-center'>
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
						<a href={item.link} key={index} target='_blank' className='rounded-sm border border-[#ffffff] text-xl text-[#fff] p-1'>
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
