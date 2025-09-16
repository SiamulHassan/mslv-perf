'use client';
import React, { useEffect, useState } from 'react';
import { MobileNav, NavMiddle } from './index';
import { Container, Flex, InputField } from '../reusables';
import Link from 'next/link';
import Image from 'next/image';
import { IoSearchOutline } from 'react-icons/io5';
import { GoHistory } from 'react-icons/go';
import { PiShoppingCartLight } from 'react-icons/pi';
import { useRouter } from 'next/navigation';
import Header from './secondaryNav/HeaderNav';

const Navbar = ({ catData }: any) => {
	const [scrolled, setScrolled] = useState(false);
	const [showCart, setShowCart] = useState(false);
	const [searchVal, setSearchVal] = useState('');
	const handleSearch = () => { };
	const router = useRouter();
	useEffect(() => {
		const onScroll = () => setScrolled(window?.scrollY > 240);
		window.addEventListener('scroll', onScroll);
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<>
			<nav className='hidden w-full lg:flex flex-col bg-mainHeader py-6'>
				{/* <NavMiddle /> */}
				<Container>
					<NavMiddle />
				</Container>

				{/* <NavLists /> */}
				{/* search in responsive */}
			</nav>

			{/* if scrolled : Desktop  */}
			<div
				className={`hidden lg:block fixed left-0 w-full z-50 transition-all duration-300 ease-in-out bg-mainHeader shadow-lg ${scrolled ? 'top-0' : 'top-[-180px]'
					}`}
			>
				{/* version 1 -- not like them */}
				{/* <div>
					<Container>
						<NavMiddle />
					</Container>
				</div> */}
				<nav className='bg-mainHeader'>
					<Container>
						<Header scrolled={scrolled} catData={catData}/>
					</Container>
				</nav>
			</div>

			{/* mobile version */}
			<Container>
				<MobileNav catData={catData}/>
			</Container>

			{/* if scrolled: Mobile  */}
			<div
				className={`block lg:hidden fixed left-0 w-full z-50 transition-all duration-300 ease-in-out bg-white shadow-lg ${scrolled ? 'top-0' : 'top-[-180px]'
					}`}
			>
				<div>
					<Container>
						<MobileNav scrolled={scrolled} catData={catData} />
					</Container>
				</div>
			</div>
		</>
	);
};

export default Navbar;
