'use client'
import React, { useEffect } from 'react';
import { Flex, AboutCart, Container } from '@/components/reusables';
import { aboutUsCartData } from '@/app/api/fakeApi/aboutUsData';
import Aos from 'aos'
import 'aos/dist/aos.css';

type Props = {};

const AboutUsCartSec = (props: Props) => {

		useEffect(() => {
			Aos.init({
				duration: 700,
				once: true,
			})
			Aos.refresh() // ensures it re-checks DOM
		}, [])
	
		
	return (
		<Container>
			<Flex data-aos="fade-up" className='flex-col lg:flex-row justify-center gap-20 pt-20 mt-[-200px] font-primaryFont'>
				{aboutUsCartData?.map(cart => (
					<AboutCart
						key={cart.id}
						cartIcon={cart.cartIcon}
						cartIconBg={cart.iconColor}
						cartDescription={cart.cartInfo}
					/>
				))}
			</Flex>
		</Container>
	);
};

export default AboutUsCartSec;
