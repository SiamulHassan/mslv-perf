'use client';
import React, { useEffect, useState } from 'react';
import { NavMiddle } from './index';
import { Container, Flex, InputField } from '../reusables';
import Link from 'next/link';
import Image from 'next/image';
import { IoSearchOutline } from 'react-icons/io5';
import { GoHistory } from 'react-icons/go';
import { PiShoppingCartLight } from 'react-icons/pi';
import { useRouter } from 'next/navigation';

const Navbar = () => {
	const [scrolled, setScrolled] = useState(false);
	const [showCart, setShowCart] = useState(false);
	const [searchVal, setSearchVal] = useState('');
	const handleSearch = () => {};
	const router = useRouter();
	useEffect(() => {
		const onScroll = () => setScrolled(window?.scrollY > 240);
		window.addEventListener('scroll', onScroll);
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<>
			<nav className='hidden w-full lg:flex flex-col gap-[25px] mt-[10px] mb-[25px] items-center bg-navBg'>
				{/* <NavMiddle /> */}
				<Container>
					<NavMiddle />
				</Container>

				{/* <NavLists /> */}
				{/* search in responsive */}
			</nav>

			{/* if scrolled : Desktop  */}
			<div
				className={`hidden lg:block fixed left-0 w-full z-50 transition-all duration-300 ease-in-out bg-white py-[4px] shadow-lg ${
					scrolled ? 'top-0' : 'top-[-180px]'
				}`}
			>
				<div>
					<Container>
						<NavMiddle />
					</Container>
				</div>
			</div>

			{/* mobile version */}
			{/* <MobileNav /> */}

			{/* if scrolled: Mobile  */}
			{/* <div
				className={`block lg:hidden fixed left-0 w-full z-50 transition-all duration-300 ease-in-out bg-white shadow-lg ${
					scrolled ? 'top-0' : 'top-[-180px]'
				}`}
			>
				<div>
					<Container>
						<MobileNav />
					</Container>
				</div>
			</div> */}
		</>
	);
};

export default Navbar;
