import React from 'react';
import { Flex } from '@/components/reusables';
import { ImQuotesLeft } from 'react-icons/im';
import parse from 'html-react-parser';

type Props = {
	missionImg: string;
	missionInfo: string;
	missionColor: string;
	bandStyle: string;
	extraStyle?: string;
	dataAosAnimation?: string
};

const AboutUsMission = ({
	missionImg,
	missionInfo,
	missionColor,
	bandStyle,
	extraStyle,
	dataAosAnimation
}: Props) => {
	return (
		<Flex 
		data-aos={dataAosAnimation} data-aos-delay="300"
		className={`flex-col lg:flex-row justify-around gap-10 p-8 items-center ${extraStyle}`}>

			<img loading='lazy' src={missionImg} alt='#' className='lg:h-[300px]' />
			<div className='mt-6 rounded-md py-8  px-12 text-center relative  bg-[#fff] shadow-[2px_2px_10px_#00000044]'>
				<ImQuotesLeft
					className='text-4xl'
					style={{ color: `${missionColor}` }}
				/>
				<div className='font-primary font-normal text-aboutUsInfo text-lg mt-6'>
					{parse(missionInfo)}
				</div>
				<span
					className={`absolute top-[50%] translate-y-[-50%] w-full h-[50px] opacity-70 ${bandStyle}`}
					style={{ backgroundColor: `${missionColor}` }}
				></span>
			</div>
		</Flex>
	);
};

export default AboutUsMission;
