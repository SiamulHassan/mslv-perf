import React from 'react';
import { Flex } from '@/components/reusables';
import { FaqQuestionsRow } from './index';
import { faqQuestions } from '@/app/api/fakeApi/faqQuestions';

type Props = {};

const FaqBox = (props: Props) => {
	return (
		<div className='bg-white px-5 lg:px-20 pb-14 shadow-lg rounded-3xl lg:w-[1100px] m-auto my-20 text-faqMainColor'>
			<img loading='lazy' src='/locals/faq.webp' alt='FAQ Image' />

			<Flex className='items-center gap-2'>
				<span className='text-2xl font-semibold text-red-500'>?</span>
				<h1 className='font-primary font-bold text-faqHeadSize'>
					FAQ - Frequently Asked Questions
				</h1>
			</Flex>

			{faqQuestions?.map((items, i) => (
				<FaqQuestionsRow
					key={i}
					questionID={items.id}
					question={items.question}
					answer={items.answer}
				/>
			))}
		</div>
	);
};

export default FaqBox;
