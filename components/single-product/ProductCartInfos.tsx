'use client';

import React, { useState } from 'react';
import { Flex } from '../reusables';
import { productCartDescription } from '@/app/api/fakeApi/productCartDetails';

type Props = {};

const ProductCartInfos = (props: Props) => {
	const [activeTab, setActiveTab] = useState(0);

	return (
		<>
			<Flex className='justify-center border-t border-b border-[#dbdbdb] mt-10'>
				{productCartDescription?.tabs.map((tab, index) => (
					<button
						key={index}
						onClick={() => setActiveTab(index)}
						className={`w-full py-3 text-sm font-medium transition-colors ${
							activeTab === index
								? 'bg-[#dbdbdb] text-gray-900 font-semibold'
								: 'text-[#00000088]'
						}`}
					>
						{tab}
					</button>
				))}
			</Flex>

			{/* Tab Content */}
			<div className='mt-4'>
				{activeTab === 0 && (
					<div>
						<p className='text-gray-700 text-sm mb-4'>
							{productCartDescription.product.description}
						</p>
						<p className='font-semibold mb-2'>
							Color:{' '}
							<span className='font-normal'>
								{productCartDescription.product.color}
							</span>
						</p>
						<h4 className='font-semibold mb-2'>Detailed Specifications:</h4>
						<ul className='list-disc list-inside text-gray-600'>
							{productCartDescription.product.specifications.map((spec, i) => (
								<li key={i}>{spec}</li>
							))}
						</ul>
					</div>
				)}
				{activeTab === 1 && (
					<div className='text-gray-500 italic'>No comments yet.</div>
				)}
			</div>
		</>
	);
};

export default ProductCartInfos;
