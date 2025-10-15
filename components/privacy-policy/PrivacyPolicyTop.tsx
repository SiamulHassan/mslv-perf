'use client';
import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy';
import { useEffect } from 'react';
import { Flex } from '@/components/reusables';
import Aos from 'aos';
import parse from 'html-react-parser';
const PrivacyPolicyTop = ({ data, isLoading }: any) => {
	useEffect(() => {
		Aos.init({
			duration: 700,
			once: true,
		});
		Aos.refresh();
	}, []);
	console.log('err d::', data);
	return (
		<section
			data-aos='fade-top'
			className='my-20 p-10 lg:p-20 bg-[#ffffff] rounded-4xl shadow-2xl'
		>
			<Flex className='flex-col lg:flex-row items-center gap-14'>
				<div>
					<h1 className='font-semibold text-privacyPolicyTitleSize text-privacyPolicyTitleColor'>
						{privacyPolicies?.title}
					</h1>
					{isLoading ? (
						<p>Loading ...</p>
					) : (
						<p className='mt-5 lg:mt-15 text-privacyPolicyMainColor'>
							{data?.privacyPolicyText ? (
								parse(data.privacyPolicyText)
							) : (
								<p>No privacy policy information found.</p>
							)}
						</p>
					)}
				</div>

				<img
					src='/locals/privacy-policy1.webp'
					alt='image'
					className='lg:w-[600px] lg:h-[300px]'
				/>
			</Flex>
		</section>
	);
};

export default PrivacyPolicyTop;
