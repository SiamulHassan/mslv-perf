'use client';
import React, { useState, useEffect } from 'react';
import { CommonHeading, PermissionGurd } from '../reusableComponents';
import {
	useEditAboutUsMutation,
	useGetAboutUsQuery,
	useAddAboutUsMutation,
} from '@/app/store/services/commonApi';
import dynamic from 'next/dynamic';
import { Bounce, toast } from 'react-toastify';

const CustomEditor = dynamic(() => import('../reusableComponents/CustomEditor'), {
	ssr: false,
});

const FIXED_KEYS = [
	{ key: 'aboutUsText', label: 'About Us' },
	{ key: 'cardTextOne', label: 'Card Text One' },
	{ key: 'cardTextTwo', label: 'Card Text Two' },
	{ key: 'cardTextThree', label: 'Card Text Three' },
	{ key: 'cardTextFour', label: 'Card Text Four' },
	{ key: 'cardTextFive', label: 'Card Text Five' },
];

const AboutUsComponent = () => {
	const { data: aboutUsData, isLoading } = useGetAboutUsQuery();
	const [editAboutUs] = useEditAboutUsMutation();
	const [createAboutUs] = useAddAboutUsMutation();

	// optional chain to avoid crashing
	const existingData = aboutUsData?.[0] ?? {};

	// initialize empty, then fill when data comes
	const [aboutChanges, setAboutChanges] = useState<Record<string, string>>({});

	// sync local state when API data loads
	useEffect(() => {
		if (aboutUsData?.[0]) {
			setAboutChanges(
				FIXED_KEYS.reduce(
					(acc, { key }) => ({
						...acc,
						[key]: aboutUsData[0][key] || '',
					}),
					{}
				)
			);
		}
	}, [aboutUsData]);

	const handleSave = async (id?: string) => {
		try {
			let response;
			if (id) {
				response = await editAboutUs({ id, body: aboutChanges }).unwrap();
			} else {
				response = await createAboutUs(aboutChanges).unwrap();
			}

			if (response?.message) {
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
				<CommonHeading headName="About Us" />
				<ul className="bg-box px-10 py-6 my-10 rounded-2xl">
					<li className="border-b-2 py-4">
						{FIXED_KEYS.map(({ key, label }) => (
							<div key={key} className="mb-6">
								<span className="font-medium block mb-2">{label}</span>
								<CustomEditor
									value={aboutChanges[key] || ''}
									onChange={(value: string) =>
										setAboutChanges(prev => ({
											...prev,
											[key]: value,
										}))
									}
									placeholder={`Write ${label} here...`}
								/>
							</div>
						))}
						<div className="flex justify-end">
							<button
								onClick={() => handleSave(existingData.id)}
								className="px-6 py-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 hover:w-[250px] w-[150px] text-xl text-white font-normal cursor-pointer rounded-lg"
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

export default AboutUsComponent;
