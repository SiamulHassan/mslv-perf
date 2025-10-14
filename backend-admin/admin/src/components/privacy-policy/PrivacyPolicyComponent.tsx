'use client';
import React, { useEffect, useState } from 'react';
import { CommonHeading, PermissionGurd } from '../reusableComponents';
import {
	useGetPrivacyPolicyQuery,
	useEditPrivacyPolicyMutation,
	useAddPrivacyPolicyMutation,
} from '@/app/store/services/commonApi';
import dynamic from 'next/dynamic';
import { Bounce, toast } from 'react-toastify';
import Skeleton from 'react-loading-skeleton';

const CustomEditor = dynamic(
	() => import('../reusableComponents/CustomEditor'),
	{ ssr: false }
);

const FIXED_KEYS = [
	{ key: 'privacyPolicyText', label: 'Privacy Policy Text' },
	{ key: 'storeInfoLabel', label: 'Store Info Label' },
	{ key: 'storeInfo1', label: 'Store Info One' },
	{ key: 'storeInfo2', label: 'Store Info Two' },
	{ key: 'storeInfo3', label: 'Store Info Three' },
	{ key: 'storeInfo4', label: 'Store Info Four' },
	{ key: 'storeInfo5', label: 'Store Info Five' },
	{ key: 'securityInfo', label: 'Security Infos' },
];
// useGetPrivacyPolicyQuery,
// 	useAddPrivacyPolicyMutation,
// 	useEditPrivacyPolicyMutation,
// 	useDeletePrivacyPolicyMutation,
const PrivacyPolicyComponent = () => {
	const { data: pirvacyData, isLoading } = useGetPrivacyPolicyQuery();
	const [editPirvacyPolicy] = useEditPrivacyPolicyMutation();
	const [createPirvacyPolicy] = useAddPrivacyPolicyMutation();
console.log(pirvacyData)
	// Grab the first aboutUs object if exists
	const existingData = pirvacyData?.[0] ?? {};

	const [privacyChanges, setPrivacyChanges] = useState<Record<string, string>>({});

	// sync local state when API data loads
		useEffect(() => {
			if (pirvacyData?.[0]) {
				setPrivacyChanges(
					FIXED_KEYS.reduce(
						(acc, { key }) => ({
							...acc,
							[key]: pirvacyData[0][key] || '',
						}),
						{}
					)
				);
			}
		}, [pirvacyData]);

	const handleSave = async (id?: string) => {
		try {
			let response;
			if (id) {
				response = await editPirvacyPolicy({
					id,
					body: privacyChanges,
				}).unwrap();
			} else {
				response = await createPirvacyPolicy(privacyChanges).unwrap();
			}

			if (response.message) {
				toast.success(`${response.message}`, {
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
				<CommonHeading headName='Privacy Policy' />
				{
					isLoading
						? <Skeleton />
						: (
							<ul className='bg-box px-10 py-6 my-10 rounded-2xl'>
								<li className='border-b-2 py-4'>
									{FIXED_KEYS?.map(({ key, label }) => (
										<div key={key} className='mb-6'>
											<span className='font-medium block mb-2'>{label}</span>
											<CustomEditor
												value={privacyChanges[key]}
												onChange={(value: string) =>
													setPrivacyChanges(prev => ({
														...prev,
														[key]: value,
													}))
												}
												placeholder={`Write ${label} here...`}
											/>
										</div>
									))}
									<div className='flex justify-end'>
										<button
											onClick={() => handleSave(existingData.id)}
											className='px-6 py-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 hover:w-[250px] w-[150px] text-xl text-white font-normal cursor-pointer rounded-lg'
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

export default PrivacyPolicyComponent;
