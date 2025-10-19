import React from 'react';
import {
	CareerBottom,
	CareerBottomCounter,
	CareerList,
	CareerTop,
} from '@/components/career';

const CareerCompo = ({ careerData }: any) => {
	return (
		<>
			<CareerTop />
			<CareerList data={careerData} />
			<CareerBottom />
			<CareerBottomCounter />
		</>
	);
};

export default CareerCompo;
