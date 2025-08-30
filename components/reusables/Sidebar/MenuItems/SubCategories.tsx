'use client';
import Link from 'next/link';
import React, { useState } from 'react';
import { PrimaryText, SecondaryText } from '../../Fonts';
import slugify from 'slugify';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useNavContext } from '../Sidebar';

const SubCategories = ({
	childSubs,
	activeParent,
	pagetype,
	isMobile,
}: any) => {
	return (
		<ul>
			{childSubs?.map((sub: any, index: number) => (
				<li
					key={sub?._id}
					className={`px-4 py-3 transition-colors ${
						index !== childSubs.length - 1
							? 'border-b border-subHeader mx-2'
							: 'mx-2'
					}`}
				>
					{sub?.name?.includes('All') || sub?.name?.includes('all') ? (
						<Link
							href={`/${pagetype}/${slugify(activeParent?.name)}`}
							className='block'
						>
							<SecondaryText
								className={`hover:text-mainHeader transition-colors ${
									isMobile ? 'uppercase text-sm' : 'text-sm'
								}`}
							>
								{sub?.name}
							</SecondaryText>
						</Link>
					) : (
						<Link href={`/${pagetype}/${slugify(sub?.name)}`} className='block'>
							<SecondaryText
								className={`hover:text-mainHeader transition-colors ${
									isMobile ? 'uppercase' : ''
								}`}
							>
								{/* {sub?.icon && (
															<sub.icon size={16} className='text-black' />
														)} */}
								{sub?.name}
							</SecondaryText>
						</Link>
					)}
				</li>
			))}
		</ul>
	);
};

export default SubCategories;
