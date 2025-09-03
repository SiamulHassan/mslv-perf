'use client'
import React, { useEffect } from 'react';
import { Flex } from '@/components/reusables';
import { ContactUsFrom } from './index';
import Aos from 'aos'
import 'aos/dist/aos.css';

type Props = {};

const ContactUsTop = (props: Props) => {

	useEffect(() => {
		Aos.init({
			duration: 700,
			once: true,
		})
		Aos.refresh() 
	}, [])

	return (
		<Flex className='justify-between flex-col md:flex-row items-center gap-10 py-15 font-primaryFont'>
			<div data-aos="fade-right" className='md:w-[600px]'>
				<img
					loading='lazy'
					src='/locals/contactus.webp'
					alt='contact us image'
				/>
			</div>

			<ContactUsFrom />
		</Flex>
	);
};

export default ContactUsTop;
