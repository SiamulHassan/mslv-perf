'use client';
import React, { createContext, FC, useContext, useState } from 'react';

import { Menu, ChevronDown, ChevronRight } from 'lucide-react';

import Link from 'next/link';
import slugify from 'slugify';

type MenuItemProps = {
	data: any[];
	isMobile?: boolean | null;
	pagetype: string;
};

const SidebarContext = createContext<{
	isOpen: boolean;
	hoverable?: boolean;
	setIsOpen: (open: boolean) => void;
} | null>(null);

export const useNavContext = () => {
	const context = useContext(SidebarContext);
	if (!context) throw new Error('useNavContext must be used within NavMenu');
	return context;
};

type SidebarProps = { children: React.ReactNode; hoverable?: boolean };
const Sidebar = ({ children, hoverable }: SidebarProps) => {
	const [isOpen, setIsOpen] = useState(hoverable ? false : true);
	return (
		<SidebarContext.Provider value={{ isOpen, setIsOpen, hoverable }}>
			<div
				className={`relative`}
				onMouseLeave={() => hoverable === true && setIsOpen(false)}
			>
				{children}
			</div>
		</SidebarContext.Provider>
	);
};

// sidebar heading
const MenuHeading = ({ children }: any) => {
	const { isOpen, hoverable, setIsOpen } = useNavContext();
	return (
		<div
			className='px-4 py-[10px] flex bg-black justify-between items-center relative'
			onMouseEnter={() => hoverable === true && setIsOpen(true)}
		>
			{children}
		</div>
	);
};

// sidebar menu
const MenuItems = ({ data, isMobile, pagetype }: MenuItemProps) => {
	// style based on if sidebar menu is in mobile (isMobile)

	const { isOpen, hoverable, setIsOpen } = useNavContext();

	// Separate parent & subcategories
	const parents = data?.filter((cat: any) => !cat.parentCategory);
	console.log('parnt:', parents);
	const subcategories = data?.filter((cat: any) => cat.parentCategory);
	console.log('sub cates:', subcategories);
	// Track which parent is expanded
	const [expanded, setExpanded] = useState<string | null>(null);

	const toggleExpand = (id: string) => {
		setExpanded(prev => (prev === id ? null : id));
	};

	// Get subcategories for the expanded parent
	const getSubcategoriesForParent = (parentId: string) => {
		return subcategories?.filter(
			(sub: any) => sub.parentCategory?._id === parentId
		);
	};

	// styles isMobile

	return (
		<div className='relative w-full'>
			<div
				className={`w-full transition-all duration-300 overflow-hidden
        ${
					hoverable === true
						? 'absolute top-[44px] left-0 w-full z-[20] bg-white' // Always absolute for hoverable
						: 'relative z-[1]'
				} 
        ${
					isOpen
						? 'opacity-100 visible pointer-events-auto translate-y-0 max-h-[1000px]'
						: 'opacity-0 invisible pointer-events-none translate-y-[-10px] max-h-0'
				}`}
			>
				<div className='flex w-full'>
					{/* Main Categories */}
					<div className='flex-shrink-0 w-full'>
						<ul
							className={`w-full ${
								isMobile ? 'border-0' : 'border border-b-0 border-subHeader'
							}`}
						>
							{parents?.map((parent: any) => {
								const childSubs = subcategories?.filter(
									(sub: any) => sub.parentCategory?._id === parent._id
								);
								const hasSub = childSubs?.length > 0;
								const isExpanded = expanded === parent?._id;
								// for now keep isExpanded color black cause no other color was mentioned.
								return (
									<li key={parent._id} className='relative'>
										<div
											className={`border-b border-subHeader ${
												isMobile ? 'py-3' : 'py-4 px-3'
											} flex justify-between items-center cursor-pointer hover:text-secondaryColor ${
												hasSub ? 'font-medium' : ''
											} ${
												isExpanded ? 'text-mainHeader' : 'text-primaryColor'
											}`}
											onClick={() => hasSub && toggleExpand(parent._id)}
										>
											{isMobile ? (
												<p
													className={`uppercase font-primary ${
														isExpanded ? 'text-mainHeader' : 'text-black'
													} hover:text-secondaryColor`}
												>
													{/* {parent?.icon && (
											<parent.icon size={18} className='text-red-500' />
										)} */}
													{pagetype == 'brand' ? (
														<Link href={`/brands/${parent?.name}`}>
															<p className='font-primary'>{parent?.name}</p>
														</Link>
													) : (
														<p className='font-primary'>{parent?.name}</p>
													)}
												</p>
											) : (
												<p
													className={`font-primary flex gap-3 items-center ${
														isExpanded ? 'text-mainHeader' : 'text-primaryText'
													} hover:text-secondaryColor`}
												>
													{parent?.icon && (
														<parent.icon
															size={18}
															className={`${
																isExpanded
																	? 'text-mainHeader'
																	: 'text-primaryText'
															}`}
														/>
													)}
													{pagetype == 'brand' ? (
														<Link href={`/brands/${parent?.name}`}>
															<p className='font-primary'>{parent?.name}</p>
														</Link>
													) : (
														<p className='font-primary font-light tracking-wide text-[16px]'>
															{parent?.name}
														</p>
													)}
												</p>
											)}
											{hasSub &&
												(isExpanded ? (
													<ChevronDown size={16} />
												) : (
													<ChevronRight size={16} />
												))}
										</div>
									</li>
								);
							})}
						</ul>
					</div>
				</div>
			</div>
			{/* Subcategories Panel */}
			{expanded &&
				(() => {
					const activeParent = parents?.find((p: any) => p._id === expanded);
					const childSubs = getSubcategoriesForParent(expanded);

					return childSubs && childSubs.length > 0 ? (
						<div className='absolute top-0 -right-[241px] z-[99] flex-grow w-[242px]'>
							<div className='bg-white shadow-sm'>
								{/* Subcategory Header */}
								{/* <div className='bg-gray-50 px-4 py-2 border-b border-subHeader'>
									<p className='font-medium text-primaryColor text-sm'>
										{activeParent?.name} Categories
									</p>
								</div> */}

								{/* Subcategories List */}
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
											{sub?.name?.includes('All') ||
											sub?.name?.includes('all') ? (
												<Link
													href={`/${pagetype}/${slugify(activeParent?.name)}`}
													className='block'
												>
													<p
														className={`font-primary flex gap-2 items-center hover:text-secondaryColor transition-colors ${
															isMobile ? 'uppercase text-sm' : 'text-sm'
														}`}
													>
														{/* {sub?.icon && (
															<sub.icon size={16} className='text-black' />
														)} */}
														{sub?.name}
													</p>
												</Link>
											) : (
												<Link
													href={`/${pagetype}/${slugify(sub?.name)}`}
													className='block'
												>
													<p
														className={`font-primary flex gap-2 items-center hover:text-mainHeader transition-colors ${
															isMobile ? 'uppercase text-sm' : 'text-sm'
														}`}
													>
														{/* {sub?.icon && (
															<sub.icon size={16} className='text-black' />
														)} */}
														{sub?.name}
													</p>
												</Link>
											)}
										</li>
									))}
								</ul>
							</div>
						</div>
					) : null;
				})()}
		</div>
	);
};
// assigning components
Sidebar.MenuHeading = MenuHeading;
Sidebar.MenuItems = MenuItems;

export default Sidebar;
// const MenuItems = ({ data, isMobile, pagetype }: MenuItemProps) => {
// 	// style based on if sidebar menu is in mobile (isMobile)

// 	const { isOpen, hoverable, setIsOpen } = useNavContext();

// 	// Separate parent & subcategories
// 	const parents = data?.filter((cat: any) => !cat.parentCategory);
// 	console.log('parnt:', parents);
// 	const subcategories = data?.filter((cat: any) => cat.parentCategory);

// 	// Track which parent is expanded
// 	const [expanded, setExpanded] = useState<string | null>(null);

// 	const toggleExpand = (id: string) => {
// 		setExpanded(prev => (prev === id ? null : id));
// 	};

// 	// styles isMobile

// 	return (
// 		<div
// 			className={`transition-all duration-300 overflow-hidden
//         ${
// 					hoverable === true
// 						? 'absolute top-[44px] left-0 w-full z-[20] bg-white' // Always absolute for hoverable
// 						: 'relative z-[1]'
// 				}
//         ${
// 					isOpen
// 						? 'opacity-100 visible pointer-events-auto translate-y-0 max-h-[1000px]'
// 						: 'opacity-0 invisible pointer-events-none translate-y-[-10px] max-h-0'
// 				}`}
// 		>
// 			<ul
// 				className={`${
// 					isMobile
// 						? 'border-0'
// 						: 'border border-subHeader divide-y divide-subHeader'
// 				}`}
// 			>
// {parents?.map((parent: any) => {
// 	const childSubs = subcategories?.filter(
// 		(sub: any) => sub.parentCategory?._id === parent._id
// 	);
// 	const hasSub = childSubs?.length > 0;
// 	const isExpanded = expanded === parent?._id;
// 	// for now keep isExpanded color black cause no other color was mentioned.
// 	return (
// 		<li key={parent._id}>
// 			{/* Parent Row */}
// <div
// 	className={`${
// 		isMobile ? 'py-3' : 'p-3'
// 	} flex justify-between items-center cursor-pointer hover:text-secondaryColor ${
// 		hasSub ? 'font-medium' : ''
// 	} ${isExpanded ? 'text-black' : 'text-primaryColor'}`}
// 	onClick={() => hasSub && toggleExpand(parent._id)}
// >
// 	{isMobile ? (
// 		<p
// 			className={`uppercase font-primary ${
// 				isExpanded ? 'text-black' : 'text-primaryColor'
// 			} hover:text-secondaryColor`}
// 		>
// 			{/* {parent?.icon && (
// 				<parent.icon size={18} className='text-red-500' />
// 			)} */}
// 			{pagetype == 'brand' ? (
// 				<Link href={`/brands/${parent?.name}`}>
// 					{parent?.name}
// 				</Link>
// 			) : (
// 				parent?.name
// 			)}
// 		</p>
// 	) : (
// 		<p
// 			className={`font-primary flex gap-3 items-center ${
// 				isExpanded ? 'text-black' : 'text-primaryColor'
// 			} hover:text-secondaryColor`}
// 		>
// 			{parent?.icon && (
// 				<parent.icon size={18} className='text-black' />
// 			)}
// 			{pagetype == 'brand' ? (
// 				<Link href={`/brands/${parent?.name}`}>
// 					{parent?.name}
// 				</Link>
// 			) : (
// 				parent?.name
// 			)}
// 		</p>
// 	)}
// 	{hasSub &&
// 		(isExpanded ? (
// 			<ChevronDown size={16} />
// 		) : (
// 			<ChevronRight size={16} />
// 		))}
// 			</div>

// 							{/* Subcategories */}
// 							{hasSub && isExpanded && (
// 								<ul className='divide-y divide-subHeader'>
// 									{childSubs?.map((sub: any) => (
// 										<li
// 											key={sub?._id}
// 											className={`${
// 												isMobile
// 													? 'pl-6 p-2 border-0'
// 													: 'pl-6 p-2 border-subHeader first:border-t'
// 											}`}
// 										>
// 											{sub?.name?.includes('All') ||
// 											sub?.name?.includes('all') ? (
// 												<Link
// 													href={`/${pagetype}/${slugify(parent?.name)}`}
// 													className='block'
// 												>
// 													<p
// 														className={`font-primary ${
// 															isMobile ? 'uppercase' : 'hover:text-primaryColor'
// 														}`}
// 													>
// 														{sub?.name}
// 													</p>
// 												</Link>
// 											) : (
// 												<Link
// 													href={`/${pagetype}/${slugify(sub?.name)}`}
// 													className='block'
// 												>
// 													<p
// 														className={`font-primary flex gap-2 items-center ${
// 															isMobile ? 'uppercase' : 'hover:text-primaryColor'
// 														}`}
// 													>
// 														{sub?.icon && (
// 															<sub.icon size={18} className='text-black' />
// 														)}
// 														{sub?.name}
// 													</p>
// 												</Link>
// 											)}
// 										</li>
// 									))}
// 								</ul>
// 							)}
// 						</li>
// 					);
// 				})}
// 			</ul>
// 		</div>
// 	);
// };
