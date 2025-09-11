'use client'
import React, { useEffect } from 'react';
import { Flex, Container, AboutUsMission } from '@/components/reusables';
import Aos from 'aos'
import 'aos/dist/aos.css';

type Props = {
	aboutUsMissions: Array<{
		id: number;
		missionImg: string;
		missionInfo: string;
		missionColor: string,
	}>
};


const AboutUsBottomSec = ({ aboutUsMissions }: Props) => {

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
				{aboutUsMissions?.map((mission) => (
					<AboutUsMission
						key={mission.id}
						{...mission}
						extraStyle={mission.id % 2 === 0 ? 'lg:flex-row-reverse' : ''}
						bandStyle={
							mission.id % 2 !== 0
								? 'right-[-45%] translate-x-[50%]'
								: 'left-[-45%] translate-x-[-50%]'
						}
						dataAosAnimation={
							mission.id % 2 !== 0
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
