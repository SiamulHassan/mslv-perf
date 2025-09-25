'use client';
import { footerSections, footerShippings } from '@/app/api/fakeApi/footerData';
import React from 'react';
import { Flex } from '@/components/reusables';
import { AiOutlineInstagram } from 'react-icons/ai';
import { FaLinkedin, FaTiktok, FaYoutube } from 'react-icons/fa';
import { RiFacebookCircleFill } from 'react-icons/ri';
import { useGetAllQuery } from '@/store/services/commonApi';

const FooterBottom = () => {
	const { data } = useGetAllQuery({ path: 'websettings' });
	const icons:any = [];
	// const icons = [
	// 	{ Icon: RiFacebookCircleFill, link: data?.settings[0].facebook },
	// 	{ Icon: FaYoutube, link: data?.settings[0].youtube },
	// 	{ Icon: FaTiktok, link: data?.settings[0].tiktok },
	// 	{ Icon: FaLinkedin, link: data?.settings[0].linkedin },
	// 	{ Icon: AiOutlineInstagram, link: data?.settings[0].instagram },
	// ];

	return (
		<div className='flex flex-col md:flex-row justify-evenly items-start lg:items-center gap-4 py-4 text-gray-400 text-sm'>
			<div className='flex flex-col items-start gap-1'>
				<span className='font-semibold text-white'>Shipping System:</span>
				<Flex className='gap-3 items-stretch lg:ml-4'>
					{footerShippings.map(src => (
						<a key={src.id} href={src.link} className='bg-[#fff]'>
							<img
								loading='lazy'
								referrerPolicy='no-referrer'
								src={src.img}
								alt='shipping'
								className='w-[60px] h-[40px]  px-1 object-contain'
							/>
						</a>
					))}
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
					{icons?.map((item:any, index:number) => (
						<a
							href={item?.link}
							key={index}
							target='_blank'
							className='rounded-sm border border-[#ffffff] text-xl text-[#fff] p-1'
						>
							<item.Icon />
						</a>
					))}
				</Flex>
			</div>
		</div>
	);
};

export default FooterBottom;
