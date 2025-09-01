import React from 'react';
import { Container, SecondaryHead } from '@/components/reusables';
import { ContactUsBottom, ContactUsTop } from './index';

type Props = {};

const ContactUsPage = (props: Props) => {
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
				<ContactUsBottom />
			</Container>
		</>
	);
};

export default ContactUsPage;
