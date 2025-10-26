import React from 'react';
import { Flex } from '@/components/reusables';
import { TbBriefcase2Filled } from 'react-icons/tb';
import Link from 'next/link';

type careerListProps = {
	careerTitle: string;
	deadlineDate: string;
	vacancies?: string;
	applyLink: string;
	companyName?: string;
};

const SingleCareerCard = ({
	careerTitle,
	deadlineDate,
	vacancies,
	applyLink,
	companyName,
}: careerListProps) => {
	return (
		<Flex className='flex-col sm:flex-row justify-between sm:items-center p-10 bg-[#ffffff] rounded-2xl mt-6'>
			<div>
				<h3>{careerTitle}</h3>
				<Flex className='items-center gap-2 text-career2ndColor mt-5'>
					<TbBriefcase2Filled /> {companyName}
					{/* <TbBriefcase2Filled /> Company */}
				</Flex>
			</div>

			<div>
				<h3 className='text-career2ndColor'>Deadline</h3>
				<p className='text-careerText2ndColor'>
					{deadlineDate?.slice(0, 10)}
				</p>
				<p className='text-careerText2ndColor'>Vacancies: {vacancies}</p>
			</div>

			<Link target='_blank' href={applyLink || '/'}>
				<button className='px-8 py-2 bg-careerApplyBtnBg rounded-full text-career2ndColor font-semibold cursor-pointer'>
					Apply Now
				</button>
			</Link>
		</Flex>
	);
};

export default SingleCareerCard;
