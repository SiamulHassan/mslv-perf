'use client'
import React, { useEffect } from 'react';
import { Flex } from '@/components/reusables';
import Aos from 'aos';

type Props = {};

const ContactUsBottom = (props: Props) => {

		useEffect(() => {
			Aos.init({
				duration: 700,
				once: true,
			})
			Aos.refresh() 
		}, [])
	
	return (
		<Flex data-aos="fade-up" className='justify-between flex-col-reverse md:flex-row items-center pt-15 mb-section font-primaryFont'>
			<div className='md:w-[600px] p-10 rounded-2xl shadow-[4px_4px_10px_#d765f388] bg-[#fff]'>
				<h3 className='font-semibold text-lg text-infoHead'>Contact Us</h3>
				<p className='font-normal text-lg text-infos'>
					For any questions, feedback, companies. or support, please feel free
					to get in touch with us.
				</p>

				<h3 className='font-semibold text-lg text-infotext-infoHead mt-10'>
					Address:
				</h3>
				<ul className='font-normal text-lg text-infos'>
					<li>
						Shop No.10, Aziz Super Market,
						<br />
						Dhaka - 1000, Bangladesh
					</li>
					<br />
					<li>Mobile: +88 017989438494</li>
					<li>Email: support@mslvfashion.com</li>
					<li>Website: www.mslvfashion.com</li>
					<li>
						Social Media: Facebook, Youtube, Tiktok, <br /> Linkedin, Instagram.
					</li>
				</ul>

				<h3 className='font-semibold text-lg text-infoHead mt-10'>
					Customer Service Hours:
				</h3>
				<p className='font-normal text-lg text-infos'>
					Everyday from 10:00 AM to 8:00 PM
				</p>
			</div>

			<div className='md:w-[600px]'>
				<img
					loading='lazy'
					src='/locals/contactus-bottom.webp'
					alt='contact us image'
				/>
			</div>
		</Flex>
	);
};

export default ContactUsBottom;
