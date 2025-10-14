'use client';
import React from 'react';
import { CommonHeading, PermissionGurd } from '../reusableComponents';

const BusinessWithUsComponents = () => {
	return (
		<PermissionGurd permission={['cms']}>
			<section>
				<CommonHeading headName='Business With Us' />
			</section>
		</PermissionGurd>
	);
};

export default BusinessWithUsComponents;
