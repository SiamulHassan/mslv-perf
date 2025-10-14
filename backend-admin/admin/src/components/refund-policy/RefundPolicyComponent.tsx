'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { CommonHeading, PermissionGurd } from '../reusableComponents';
import {
	useAddRefundPolicyMutation,
	useEditRefundPolicyMutation,
	useGetRefundPolicyQuery,
} from '@/app/store/services/commonApi';
import { Bounce, toast } from 'react-toastify';
import Skeleton from 'react-loading-skeleton';

const CustomEditor = dynamic(
	() => import('../reusableComponents/CustomEditor'),
	{ ssr: false }
);

// Fixed keys for Refund Policy schema
const FIXED_KEYS = [
	{ key: 'refundPolicyText', label: 'Refund Policy Intro' },
	{ key: 'cardTextOne', label: 'Card Text One' },
	{ key: 'cardTextTwo', label: 'Card Text Two' },
	{ key: 'cardTextThree', label: 'Card Text Three' },
	{ key: 'exchangeCondition', label: 'Exchange Conditions' },
	{ key: 'refundPolicy', label: 'Refund Policy Details' },
	{ key: 'howToExchange', label: 'How To Exchange' },
	{ key: 'note', label: 'Notes' },
	{ key: 'notEligible', label: 'Not Eligible For Refund/Exchange' },
];

const RefundPolicyComponent = () => {
	const { data: refundPolicyData, isLoading } = useGetRefundPolicyQuery();
	const [editRefundPolicy] = useEditRefundPolicyMutation();
	const [createRefundPolicy] = useAddRefundPolicyMutation();

	// pick first record if exists
	const existingData = refundPolicyData?.[0] ?? {};

	// initialize state with existing data or empty values
	const [refundChanges, setRefundChanges] = useState<Record<string, any>>({});

	// sync local state when API data loads
	useEffect(() => {
		if (refundPolicyData?.[0]) {
			setRefundChanges(
				FIXED_KEYS.reduce(
					(acc, { key }) => ({
						...acc,
						[key]: refundPolicyData[0][key] || '',
					}),
					{}
				)
			);
		}
	}, [refundPolicyData]);


	const handleSave = async (id?: string) => {
		try {
			let response;
			if (id) {
				response = await editRefundPolicy({ id, body: refundChanges }).unwrap();
			} else {
				response = await createRefundPolicy(refundChanges).unwrap();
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
				<CommonHeading headName='Refund Policy' />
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
													Array.isArray(refundChanges[key])
														? refundChanges[key].join('\n')
														: refundChanges[key]
												}
												onChange={(value: string) =>
													setRefundChanges(prev => ({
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

export default RefundPolicyComponent;
