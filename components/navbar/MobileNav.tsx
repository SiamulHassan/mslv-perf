'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Container, Flex, InputField, LogoDark, Sidebar } from '../reusables';
import AnimatedMenuIcon from './AnimatedMenu';
import { GoSearch } from 'react-icons/go';
import Badge from './Badge';
import { BsHandbag } from 'react-icons/bs';
import { FiHeart } from 'react-icons/fi';
import { categoriesData } from '@/app/api/fakeApi/menuData';
type MobileNavProps = {
	scrolled?: boolean;
	catData?: any[];
};
const MobileNav = ({ scrolled, catData }: MobileNavProps) => {
	const [showMobileMenu, setShowMobileMenu] = useState(false);
	const [showMobileSearch, setShowMobileSearch] = useState(false);
	const [searchVal, setSearchVal] = useState('');
	const handleSearch = () => { };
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
								<div className='relative'>
									<Badge>
										<span>0</span>
									</Badge>
									<BsHandbag className='w-[22px] h-[22px] text-black' />
								</div>
								<Flex
									className='cursor-pointer gap-2 relative'
								// onClick={() => setShowCart(!showCart)}
								>
									<FiHeart className='w-[22px] h-[22px] text-black' />
									<Badge>
										<span>0</span>
									</Badge>
									{/* {showCart && (
							<div className='absolute top-[54px] right-0 z-[99]'>
								<CartModal />
							</div>
						)} */}
								</Flex>
							</Flex>
						</Flex>
					</nav>

					{showMobileSearch && (
						<div className='pb-4'>
							<InputField
								name='search'
								placeholder='Search'
								value={searchVal}
								onChange={handleSearch}
								className={`lg:hidden ring-0 focus:ring-0 border-1 ${scrolled ? 'border-primaryText' : ''
									}`}
							/>
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default MobileNav;
