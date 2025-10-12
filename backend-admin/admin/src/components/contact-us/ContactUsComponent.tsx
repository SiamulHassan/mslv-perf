'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { CommonHeading, PermissionGurd } from '../reusableComponents';
import {
	useAddContactUsMutation,
	useEditContactUsMutation,
	useGetContactUsQuery,
} from '@/app/store/services/commonApi';
import { Bounce, toast } from 'react-toastify';

const CustomEditor = dynamic(
	() => import('../reusableComponents/CustomEditor'),
	{ ssr: false }
);

// fixed keys for Contact Us schema
const FIXED_KEYS = [
	{ key: 'contactText', label: 'Contact Text' },
	{ key: 'shopAddress', label: 'Shop Address' },
	{ key: 'mobile', label: 'Mobile' },
	{ key: 'email', label: 'Email' },
	{ key: 'website', label: 'Website' },
	{ key: 'socialMedia', label: 'Social Media' },
	{ key: 'serviceHours', label: 'Service Hours' },
];

const ContactUsComponent = () => {
	const { data: contactUsData, isLoading } = useGetContactUsQuery();
	const [editContactUs] = useEditContactUsMutation();
	const [createContactUs] = useAddContactUsMutation();

	// pick first record if exists
	const existingData = contactUsData?.data?.[0] ?? {};

	// initialize state with either existing data or empty strings
	const [contactChanges, setContactChanges] = useState<Record<string, string>>({});

	// sync local state when API data loads
	useEffect(() => {
		if (contactUsData?.data?.[0]) {
			setContactChanges(
				FIXED_KEYS.reduce(
					(acc, { key }) => ({
						...acc,
						[key]: contactUsData?.data?.[0][key] || '',
					}),
					{}
				)
			);
		}
	}, [contactUsData?.data]);

	const handleSave = async (id?: string) => {
		try {
			let response;
			if (id) {
				response = await editContactUs({ id, body: contactChanges }).unwrap();
			} else {
				response = await createContactUs(contactChanges).unwrap();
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
				<CommonHeading headName='Contact Us' />
				<ul className='bg-box px-10 py-6 my-10 rounded-2xl'>
					<li className='border-b-2 py-4'>
						{FIXED_KEYS.map(({ key, label }) => (
							<div key={key} className='mb-6'>
								<span className='font-medium block mb-2'>{label}</span>
								<CustomEditor
									value={contactChanges[key]}
									onChange={(value: string) =>
										setContactChanges(prev => ({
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
								className='px-6 py-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 hover:w-[250px] w-[150px] text-xl text-white rounded-lg'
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

export default ContactUsComponent;
