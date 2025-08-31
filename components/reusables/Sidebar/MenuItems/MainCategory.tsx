'use client';
import Link from 'next/link';
import React, { useState } from 'react';
import { PrimaryText, SecondaryText } from '../../Fonts';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useNavContext } from '../Sidebar';
import { slugify } from '@/lib/slugify';

const MainCategory = ({
	isMobile,
	parents,
	subcategories,
	expanded,
	toggleExpand,
	pagetype,
}: any) => {
	return (
		<ul
			className={`w-full ${
				isMobile ? 'border-0' : 'border border-b-0 border-subHeader'
			}`}
		>
			{parents?.map((parent: any, index: number) => {
				const childSubs = subcategories?.filter(
					(sub: any) => sub.parentCategory?._id === parent._id
				);
				const hasSub = childSubs?.length > 0;
				const isExpanded = expanded === parent?._id;
				// for now keep isExpanded color black cause no other color was mentioned.
				return (
					<li key={index} className='relative'>
						<div
							className={`border-b border-subHeader ${
								isMobile ? 'py-3' : 'py-4 px-3'
							} flex justify-between items-center cursor-pointer hover:text-secondaryColor ${
								hasSub ? 'font-medium' : ''
							} ${isExpanded ? 'text-mainHeader' : 'text-categroyMenu'}`}
							onClick={() => hasSub && toggleExpand(parent._id)}
						>
							{isMobile ? (
								<div
									className={`uppercase font-primary ${
										isExpanded ? 'text-mainHeader' : 'text-categroyMenu'
									} hover:text-secondaryColor`}
								>
									{/* {parent?.icon && (
											<parent.icon size={18} className='text-red-500' />
										)} */}
									{pagetype == 'brand' ? (
										<Link href={`/brands/${parent?.name}`}>
											<PrimaryText className='lg:text-sm xl:text-base'>
												{parent?.name}
											</PrimaryText>
										</Link>
									) : (
										<Link href={`/${slugify(parent?.name)}`}>
											<PrimaryText className='lg:text-sm xl:text-base'>
												{parent?.name}
											</PrimaryText>
										</Link>
									)}
								</div>
							) : (
								<div
									className={`font-primary flex gap-3 items-center ${
										isExpanded ? 'text-mainHeader' : 'text-categroyMenu'
									} hover:text-secondaryColor`}
								>
									{parent?.icon && (
										<parent.icon
											size={18}
											className={`${
												isExpanded ? 'text-mainHeader' : 'text-primaryText'
											}`}
										/>
									)}
									{pagetype == 'brand' ? (
										<Link href={`/brands/${parent?.name}`}>
											<PrimaryText className='lg:text-sm xl:text-base'>
												{parent?.name}
											</PrimaryText>
										</Link>
									) : (
										<PrimaryText className='lg:text-sm xl:text-base'>
											{parent?.name}
										</PrimaryText>
									)}
								</div>
							)}
							{hasSub &&
								(isExpanded ? (
									<ChevronDown size={16} />
								) : (
									<ChevronRight size={16} />
								))}
						</div>
						{/* Subcategories for mobile*/}
						{hasSub && isExpanded && (
							<ul className='divide-y divide-secondaryBorder lg:hidden'>
								{childSubs?.map((sub: any) => (
									<li
										key={sub?._id}
										className={`${
											isMobile
												? 'pl-6 p-2 border-0'
												: 'pl-6 p-2 border-secondaryBorder first:border-t'
										}`}
									>
										{sub?.name?.includes('All') ||
										sub?.name?.includes('all') ? (
											<Link
												href={`/${pagetype}/${slugify(parent?.name)}`}
												className='block'
											>
												<SecondaryText
													className={`${
														isMobile ? 'uppercase' : 'hover:text-primaryColor'
													}`}
												>
													{sub?.name}
												</SecondaryText>
											</Link>
										) : (
											<Link
												href={`/${pagetype}/${slugify(sub?.name)}`}
												className='block'
											>
												<SecondaryText
													className={`${
														isMobile ? 'uppercase' : 'hover:text-primaryColor'
													}`}
												>
													{sub?.name}
												</SecondaryText>
											</Link>
										)}
									</li>
								))}
							</ul>
						)}
					</li>
				);
			})}
		</ul>
	);
};

export default MainCategory;
