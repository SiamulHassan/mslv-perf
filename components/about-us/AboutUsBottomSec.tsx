'use client'
import React, { useEffect } from 'react';
import { Flex, Container, AboutUsMission } from '@/components/reusables';
import { aboutUsMissionData } from '@/app/api/fakeApi/aboutUsData';
import Aos from 'aos'
import 'aos/dist/aos.css';

type Props = {};

const AboutUsBottomSec = (props: Props) => {

	useEffect(() => {
		Aos.init({
			duration: 700,
			once: true,
		})
		Aos.refresh() // ensures it re-checks DOM
	}, [])


	return (
		<Flex className='flex-col gap-10 sm:pt-[200px] mb-section overflow-x-hidden font-primaryFont'>
			<Container>
				{aboutUsMissionData?.map((mission, i) => (
					<AboutUsMission
						key={mission.id}
						{...mission}
						extraStyle={i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}
						bandStyle={
							i % 2 === 0
								? 'right-[-45%] translate-x-[50%]'
								: 'left-[-45%] translate-x-[-50%]'
						}
						dataAosAnimation={
							i % 2 === 0
								? 'fade-right'
								: 'fade-left'
						}
					/>
				))}
			</Container>
		</Flex>
	);
};

export default AboutUsBottomSec;
