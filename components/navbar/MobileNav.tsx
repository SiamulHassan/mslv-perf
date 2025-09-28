'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Container, Flex, InputField, LogoDark, Sidebar } from '../reusables';
import AnimatedMenuIcon from './AnimatedMenu';
import { GoSearch } from 'react-icons/go';
import Badge from './Badge';
import { BsHandbag } from 'react-icons/bs';
import { FiHeart } from 'react-icons/fi';
import { useGetAllQuery } from '@/store/services/commonApi';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
type MobileNavProps = {
	scrolled?: boolean;
	catData?: any[];
};
const MobileNav = ({ scrolled, catData }: MobileNavProps) => {

	const [showMobileMenu, setShowMobileMenu] = useState(false);
	const [showMobileSearch, setShowMobileSearch] = useState(false);
	const { data } = useGetAllQuery({ path: 'products' });
	const [searchVal, setSearchVal] = useState('');

	const [suggestions, setSuggestions] = useState<any[]>([]);

	const CartSliceData = useSelector((state: any) => state.cart);

	const router = useRouter();

	// Handle search input
	const handleSearch = (value: string) => {
		setSearchVal(value);

		if (!value || !data) {
			setSuggestions([]);
			return;
		}

		// Make sure the property matches your data
		const filtered = data?.doc.filter((item: any) => {
			return item.name?.toLowerCase().includes(value.toLowerCase());
		});

		setSuggestions(filtered);
	};

	// Handle suggestion click
	const handleSuggestionClick = (id: string) => {
		router.push(`/products/${id}`);
		setSearchVal('');
		setSuggestions([]);
	};
	// console.log('suggestions', suggestions);

	return (
		<div className='lg:hidden relative'>
			{/* Menu overlay */}
			{showMobileMenu && (
				<div className='fixed inset-0 z-[99] bg-white'>
					{/* Fixed nav */}
					<div className='fixed top-0 left-0 w-full bg-white z-[11]'>
						<nav className='grid grid-cols-3 items-center'>
							<AnimatedMenuIcon
								showMobileMenu={showMobileMenu}
								setShowMobileMenu={setShowMobileMenu}
							/>
							{/* max-w-[240px] h-[48px] text-white */}
							<div className='h-[45px] justify-self-center mt-4'>
								<Link href='/' target='_blank'>
									<LogoDark height={45} width={245} />
								</Link>
							</div>
							{/* <Flex className='items-end gap-2 justify-self-end'>
										<PiShoppingCartLight className='text-[32px] text-secondaryColor' />
									</Flex> */}
						</nav>
					</div>

					{/* Scrollable menu content */}
					<div className='mt-[84px] h-[calc(100vh-84px)] overflow-y-auto'>
						<Container>
							<Sidebar hoverable={false}>
								<Sidebar.MenuItems
									data={catData ?? []}
									pagetype='category'
									isMobile={true}
								/>
							</Sidebar>

							{/* <Link href={'/sing-in'} className='inline-block py-1'>
									<TextBase
										className={`uppercase text-black hover:text-secondaryColor font-bold`}
									>
										Sign In
									</TextBase>
								</Link> */}
						</Container>
					</div>
				</div>
			)}

			{/* Normal nav when menu closed */}
			{!showMobileMenu && (
				<div>
					<nav
						className={`grid grid-cols-3 items-center my-[10px] relative z-[11]`}
					>
						<AnimatedMenuIcon
							showMobileMenu={showMobileMenu}
							setShowMobileMenu={setShowMobileMenu}
						/>
						<div className='h-[45px] justify-self-center'>
							<Link href='/'>
								<LogoDark height={45} width={145} />
							</Link>
						</div>
						<Flex className='items-center gap-3 justify-self-end'>
							<GoSearch
								className='text-categroyMenu w-[22px] h-[22px]'
								onClick={() => setShowMobileSearch(!showMobileSearch)}
							/>
							<Flex className='items-center gap-3 relative'>
								<Link
									href={"/cart"}
									target='_blank'
									className='relative'>
									<Badge>
										{CartSliceData?.totalItems}
									</Badge>
									<BsHandbag className='w-[22px] h-[22px] text-black' />
								</Link>
								<Link
									href={"/wishlist"}
									target='_blank'
									className='relative'
								>
									<Badge>
										{CartSliceData?.totalItems}
									</Badge>
									<FiHeart className='w-[22px] h-[22px] text-black' />
								</Link>
							</Flex>
						</Flex>
					</nav>

					{showMobileSearch && (
						<div className='relative w-full lg:max-w-[400px] xl:max-w-[600px] justify-self-center'>
							<InputField
								name='search'
								placeholder='Search'
								value={searchVal}
								onChange={(e) => handleSearch(e.target.value)}
								className={'w-full outline-none'}
							/>

							<div className='absolute top-[50%] translate-y-[-50%] right-[14px] flex justify-center items-center cursor-pointer'>
								<GoSearch className='text-categroyMenu w-[20px] h-[20px]' />
							</div>

							{/* Suggestions dropdown */}
							{suggestions && suggestions.length > 0 && (
								<div className='absolute top-8 left-0 right-0 bg-white text-black border border-[#00000033] text-sm rounded-sm shadow-md z-100 mt-1 max-h-64 overflow-y-auto'>
									{suggestions.map((item: any) => (
										<div
											key={item.id}
											onClick={() => handleSuggestionClick(item.id)}
											className='p-2 hover:bg-gray-100 cursor-pointer'
										>
											{item.name}
										</div>
									))}
								</div>
							)}
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default MobileNav;
