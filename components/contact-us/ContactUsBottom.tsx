'use client'
import React, { useEffect } from 'react';
import { Flex } from '@/components/reusables';
import Aos from 'aos';
import parse from 'html-react-parser';

type Props = {
	contactUsData: any
}

const ContactUsBottom = ({ contactUsData }: Props) => {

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
				<div className='font-normal text-lg text-infos'>
					{
						parse(contactUsData.contactText)
					}
				</div>

				<h3 className='font-semibold text-lg text-infotext-infoHead mt-10'>
					Address:
				</h3>
				<ul className='font-normal text-lg text-infos'>
					<li>
						{
							parse(contactUsData.shopAddress)
						}
					</li>
					<li>
						{parse(contactUsData.mobile)}
					</li>
					<li>
						{parse(contactUsData.email)}
					</li>
					<li>
						{parse(contactUsData.website)}
					</li>
					<li>
						{parse(contactUsData.socialMedia)}
					</li>
				</ul>

				<h3 className='font-semibold text-lg text-infoHead mt-10'>
					Customer Service Hours:
				</h3>
				<p className='font-normal text-lg text-infos'>
					{parse(contactUsData.serviceHours)}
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
