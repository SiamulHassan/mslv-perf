import React from 'react';
import { Flex } from '@/components/reusables';
import { ContactUsFrom } from './index';

type Props = {};

const ContactUsTop = (props: Props) => {
	return (
		<Flex className='justify-between flex-col md:flex-row items-center gap-10 py-15 font-primaryFont'>
			<div className='md:w-[600px]'>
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
