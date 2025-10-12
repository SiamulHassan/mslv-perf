'use client';
import React, { useEffect, useState } from 'react';
import { CommonHeading, PermissionGurd } from '../reusableComponents';
import {
	useGetFaqQuery,
	useEditFaqMutation,
	useAddFaqMutation,
} from '@/app/store/services/commonApi';
import dynamic from 'next/dynamic';
import { Bounce, toast } from 'react-toastify';

const CustomEditor = dynamic(
	() => import('../reusableComponents/CustomEditor'),
	{ ssr: false }
);

const FIXED_KEYS = [{ key: 'faq', label: 'Add your faqs' }];
// useGetFaqQuery,
// useEditFaqMutation,
// useAddFaqMutation,
const FaqComponent = () => {
	const { data: faqData, isLoading } = useGetFaqQuery();
	const [editFaq] = useEditFaqMutation();
	const [createFaq] = useAddFaqMutation();
	// Grab the first aboutUs object if exists
	const existingData = faqData?.data?.[0] ?? {};

	const [faqChanges, setFaqChanges] = useState<Record<string, string>>({});

	// sync local state when API data loads
	useEffect(() => {
		if (faqData?.data?.[0]) {
			setFaqChanges(
				FIXED_KEYS.reduce(
					(acc, { key }) => ({
						...acc,
						[key]: faqData?.data[0][key] || '',
					}),
					{}
				)
			);
		}
	}, [faqData?.data]);

	const handleSave = async (id?: string) => {
		try {
			let response;
			if (id) {
				response = await editFaq({
					id,
					body: faqChanges,
				}).unwrap();
			} else {
				response = await createFaq(faqChanges).unwrap();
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

	if (isLoading) return <p className="text-center py-10">Loading...</p>;

	return (
		<PermissionGurd permission={['cms']}>
			<section>
				<CommonHeading headName='Faqs' />
				<ul className='bg-box px-10 py-6 my-10 rounded-2xl'>
					<li className='border-b-2 py-4'>
						{FIXED_KEYS?.map(({ key, label }) => (
							<div key={key} className='mb-6'>
								<span className='font-medium block mb-2'>{label}</span>
								<CustomEditor
									value={faqChanges[key]}
									onChange={(value: string) =>
										setFaqChanges(prev => ({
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
			</section>
		</PermissionGurd>
	);
};

export default FaqComponent;
