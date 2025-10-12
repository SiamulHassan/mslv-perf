'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { CommonHeading, PermissionGurd } from '../reusableComponents';
import {
	useAddHowToOrderMutation,
	useEditHowToOrderMutation,
	useGetHowToOrderQuery,
} from '@/app/store/services/commonApi';
import { Bounce, toast } from 'react-toastify';
import Skeleton from 'react-loading-skeleton';

const CustomEditor = dynamic(
	() => import('../reusableComponents/CustomEditor'),
	{ ssr: false }
);

// fixed keys for How To Order schema
const FIXED_KEYS = [
	{ key: 'videoUrl', label: 'Video URL' },
	{ key: 'iframeUrl', label: 'Iframe URL' },
	{ key: 'content', label: 'Content' },
];

const HowToOrderComponents = () => {
	const { data: howToOrderData, isLoading } = useGetHowToOrderQuery();
	console.log('howToOrderData', howToOrderData);
	const [editHowToOrder] = useEditHowToOrderMutation();
	const [createHowToOrder] = useAddHowToOrderMutation();

	// pick first record if exists
	const existingData = howToOrderData?.[0] ?? {};

	// initialize state with either existing data or empty strings
	const [orderChanges, setOrderChanges] = useState<Record<string, string>>({});

	// sync local state when API data loads
	useEffect(() => {
		if (howToOrderData?.[0]) {
			setOrderChanges(
				FIXED_KEYS.reduce(
					(acc, { key }) => ({
						...acc,
						[key]: howToOrderData[0][key] || '',
					}),
					{}
				)
			);
		}
	}, [howToOrderData]);

	const handleSave = async (id?: string) => {
		try {
			let response;
			if (id) {
				response = await editHowToOrder({ id, body: orderChanges }).unwrap();
			} else {
				response = await createHowToOrder(orderChanges).unwrap();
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
				<CommonHeading headName='How To Order' />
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
												value={orderChanges[key]}
												onChange={(value: string) =>
													setOrderChanges(prev => ({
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

export default HowToOrderComponents;
