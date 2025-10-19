// import { careerList } from '@/app/api/fakeApi/careerData';
import React from 'react';
import { SingleCareerCard } from '../reusables';

const CareerList = ({ data }: any) => {
	return (
		<section className='py-10'>
			<h1 className='my-10 text-center text-4xl font-semibold font-primaryFont'>
				Are You Ready to{' '}
				<span className='text-career2ndColor'>Join Our Team</span>
			</h1>

			{data?.map((items: any, index: number) => (
				<SingleCareerCard
					key={index}
					companyName={items.companyName}
					careerTitle={items.jobName}
					deadlineDate={items.deadlineDate}
					vacancies={items.vacancies}
					applyLink={items.applyBtnLink}
				/>
			))}
		</section>
	);
};

export default CareerList;
