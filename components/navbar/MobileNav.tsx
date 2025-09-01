'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PiShoppingCartLight } from 'react-icons/pi';
import {
	Container,
	Flex,
	InputField,
	LogoDark,
	LogoWhite,
	Sidebar,
	TextBase,
} from '../reusables';
import AnimatedMenuIcon from './AnimatedMenu';
import { GoSearch } from 'react-icons/go';
import Badge from './Badge';
import { BsHandbag } from 'react-icons/bs';
import { FiHeart } from 'react-icons/fi';
import { LuCircleUserRound } from 'react-icons/lu';
import { categoriesData } from '@/app/api/fakeApi/menuData';
// import { Flex, InputField, TextBase } from '../reusables';
// import Container from '../reusables/Container';
// import AnimatedMenuIcon from './AnimatedMenu';
// import { Sidebar } from '../Sidebar';
// import { categoriesData } from '@/lib/menuData';
// import { navDataMobile } from '@/lib/navData';
// import { Search } from 'lucide-react';
type MobileNavProps = {
	scrolled?: boolean;
};
const MobileNav = ({ scrolled }: MobileNavProps) => {
	const [showMobileMenu, setShowMobileMenu] = useState(false);
	const [showMobileSearch, setShowMobileSearch] = useState(false);
	const [searchVal, setSearchVal] = useState('');
	const handleSearch = () => {};
	return (
		<div className='lg:hidden relative'>
			<Container>
				{/* Menu overlay */}
				{showMobileMenu && (
					<div className='fixed inset-0 z-[99] bg-white'>
						{/* Fixed nav */}
						<div className='fixed top-0 left-0 w-full bg-white z-[11]'>
							<Container>
								<nav className='grid grid-cols-3 items-center h-[70px]'>
									<AnimatedMenuIcon
										showMobileMenu={showMobileMenu}
										setShowMobileMenu={setShowMobileMenu}
									/>
									{/* max-w-[240px] h-[48px] text-white */}
									<div className='h-[50px] justify-self-center'>
										<Link href='/'>
											<LogoDark />
										</Link>
									</div>
									{/* <Flex className='items-end gap-2 justify-self-end'>
										<PiShoppingCartLight className='text-[32px] text-secondaryColor' />
									</Flex> */}
								</nav>
							</Container>
						</div>

						{/* Scrollable menu content */}
						<div className='mt-[84px] h-[calc(100vh-84px)] overflow-y-auto'>
							<Container>
								<Sidebar hoverable={false}>
									<Sidebar.MenuItems
										data={categoriesData}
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
					<div className={`${scrolled ? 'pb-4' : 'pb-0'}`}>
						<nav
							className={`grid grid-cols-3 items-center mt-[10px] mb-[10px] lg:mb-[25px] relative z-[11]`}
						>
							<AnimatedMenuIcon
								showMobileMenu={showMobileMenu}
								setShowMobileMenu={setShowMobileMenu}
							/>
							<div className='h-[45px] justify-self-center'>
								<Link href='/'>
									<LogoDark />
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
							<InputField
								name='search'
								placeholder='Search'
								value={searchVal}
								onChange={handleSearch}
								className={`lg:hidden ring-0 focus:ring-0 border-1 ${
									scrolled ? 'border-primaryText' : ''
								}`}
							/>
						)}
					</div>
				)}
			</Container>
		</div>
	);
};

export default MobileNav;

const CustomDivider = () => {
	return <div className='border-t border-secondaryBorder my-2'></div>;
};
// 'use client';
// import React, { useState } from 'react';
// import { RxHamburgerMenu } from 'react-icons/rx';
// import Link from 'next/link';
// import Image from 'next/image';
// import { PiShoppingCartLight } from 'react-icons/pi';
// import { Flex, InputField, PrimaryText, TextBase } from '../reusables';
// import Container from '../reusables/Container';
// import AnimatedMenuIcon from './AnimatedMenu';
// import { Sidebar } from '../Sidebar';
// import { categoriesData } from '@/lib/menuData';
// {
// 	/* order-2 md:order-1*/
// }
// const MobileNav = () => {
// 	const [showMobileMenu, setShowMobileMenu] = useState(false);
// 	const [searchVal, setSearchVal] = useState('');
// 	const handleSearch = () => {};
// 	return (
// 		<div className='lg:hidden mb-[10px] relative'>
// 			<Container>
// 				{/* menu items */}
// 				{showMobileMenu && (
// 					<div
// 						className={`h-screen fixed top-0 left-0 w-full z-[10] ${
// 							showMobileMenu ? 'bg-white' : ''
// 						}`}
// 					>
// 						<Container className='mt-[84px]'>
// 							<Sidebar>
// 								<Sidebar.MenuItems data={categoriesData} isMobile={true} />
// 							</Sidebar>
// 						</Container>
// 					</div>
// 				)}
// 				<nav
// 					className={`flex justify-between items-center mt-[10px] mb-[14px] lg:mb-[25px] relative z-[11]`}
// 				>
// 					{/* Animated Hamburger */}
// 					<AnimatedMenuIcon
// 						showMobileMenu={showMobileMenu}
// 						setShowMobileMenu={setShowMobileMenu}
// 					/>

// 					<div className='h-[50px]'>
// 						<Link href='/'>
// 							<Image
// 								src='/logo.png'
// 								width={0}
// 								height={0}
// 								sizes='(max-width: 768px)'
// 								alt='logo image'
// 								className='w-auto h-full object-contain'
// 							/>
// 						</Link>
// 					</div>
// 					<Flex className='items-end gap-2'>
// 						<PiShoppingCartLight className='text-[32px] text-secondaryColor' />
// 						<TextBase className='text-secondaryColor text-md'>Cart</TextBase>
// 					</Flex>
// 				</nav>
// 			</Container>
// 			<header className='block bg-headerBg py-2 text-center mb-[12px] lg:hidden'>
// 				<Container>
// 					<PrimaryText className='uppercase text-white font-normal tracking-[1px] text-shadow-lg text-[14px]'>
// 						Your trusted source for customizable blank clothing
// 					</PrimaryText>
// 				</Container>
// 			</header>
// <Container>
// 	<InputField
// 		name='search'
// 		placeholder='Search'
// 		value={searchVal}
// 		onChange={handleSearch}
// 		className={
// 			'lg:hidden ring-0 focus:ring-0 border-2 focus:border-secondaryColor'
// 		}
// 	/>
// </Container>
// 		</div>
// 	);
// };

// export default MobileNav;
