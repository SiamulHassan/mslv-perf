import React from 'react';
import { Container, SecondaryHead } from '@/components/reusables';
import { ContactUsBottom, ContactUsTop } from './index';
import getAll from '@/lib/ssr/getAll';

const ContactUsPage = async () => {

	const contactUsData = await getAll({ path: 'contact-contents' });

	return (
		<>
			<section className='bg-[#ffffff] pb-18'>
				<SecondaryHead
					secondaryHead='Contact Us'
					className='border-b-2 border-[#00000033]! pt-6'
				/>

				<Container>
					<ContactUsTop />
				</Container>
			</section>

			<Container>
				<ContactUsBottom contactUsData={contactUsData.data[0]} />
			</Container>
		</>
	);
};

export default ContactUsPage;
