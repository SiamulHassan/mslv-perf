'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { CommonHeading, PermissionGurd } from '../reusableComponents';
import {
	useAddTermsAndConditionsMutation,
	useEditTermsAndConditionsMutation,
	useGetTermsAndConditionsQuery,
} from '@/app/store/services/commonApi';
import { Bounce, toast } from 'react-toastify';
import Skeleton from 'react-loading-skeleton';

const CustomEditor = dynamic(
	() => import('../reusableComponents/CustomEditor'),
	{ ssr: false }
);

// Fixed keys for Terms & Conditions schema
const FIXED_KEYS = [
	{ key: 'termsConditionsText', label: 'Terms & Conditions' },
	{ key: 'welcomeText', label: 'Welcome Text' },
	{ key: 'ourPolicy', label: 'Our Policy' },
	{ key: 'pricingPolicy', label: 'Pricing Policy' },
	{ key: 'deliveryPolicy', label: 'Delivery Policy' },
	{ key: 'shippingPolicy', label: 'Shipping Policy' },
	{ key: 'colorDesignVariation', label: 'Color/Design Variation' },
	{ key: 'disclaimer', label: 'Disclaimer' },
	{ key: 'termsOfUse', label: 'Terms of Use' },
];

const TermsConditionComponent = () => {
	const { data: termsConditionData, isLoading } = useGetTermsAndConditionsQuery();

	const [editTerms] = useEditTermsAndConditionsMutation();
	const [createTerms] = useAddTermsAndConditionsMutation();
	// pick first record if exists
	const existingData = termsConditionData?.[0] ?? {};
	// initialize state with existing data or blanks
	const [termsChanges, setTermsChanges] = useState<Record<string, any>>({});

	// sync local state when API data loads
	useEffect(() => {
		if (termsConditionData?.[0]) {
			setTermsChanges(
				FIXED_KEYS.reduce(
					(acc, { key }) => ({
						...acc,
						[key]: termsConditionData[0][key] || '',
					}),
					{}
				)
			);
		}
	}, [termsConditionData]);

	const handleSave = async (id?: string) => {
		try {
			let response;
			if (id) {
				response = await editTerms({ id, body: termsChanges }).unwrap();
			} else {
				response = await createTerms(termsChanges).unwrap();
			}

			if (response.message) {
				toast.success(response.message, {
					position: 'top-right',
					autoClose: 1000,
					theme: 'dark',
					transition: Bounce,
				});
			}
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<PermissionGurd permission={['cms']}>
			<section>
				<CommonHeading headName='Terms & Conditions' />
				{
					isLoading
						? <Skeleton />
						: (
							<ul className='bg-box px-10 py-6 my-10 rounded-2xl'>
								<li className='border-b-2 py-4'>
									{FIXED_KEYS.map(({ key, label }) => (
										<div key={key} className='mb-6'>
											<span className='font-medium block mb-2'>{label}</span>
											<CustomEditor
												value={
													Array.isArray(termsChanges[key])
														? termsChanges[key].join('\n')
														: termsChanges[key]
												}
												onChange={(value: string) =>
													setTermsChanges(prev => ({
														...prev,
														[key]: Array.isArray(existingData[key])
															? value.split('\n')
															: value,
													}))
												}
												placeholder={`Write ${label} here...`}
											/>
										</div>
									))}
									<div className='flex justify-end'>
										<button
											onClick={() => handleSave(existingData.id)}
											className='px-6 py-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 w-[150px] hover:w-[250px] text-xl text-white rounded-lg'
										>
											{existingData.id ? 'Save' : 'Create'}
										</button>
									</div>
								</li>
							</ul>
						)
				}
			</section>
		</PermissionGurd>
	);
};

export default TermsConditionComponent;
