'use client';
import React, { useState } from 'react';
// import { Flex, InputField, PrimaryText, TextBase } from '../reusables';
import Image from 'next/image';
import Link from 'next/link';
import { IoSearchOutline } from 'react-icons/io5';
import { GoHistory } from 'react-icons/go';
import { PiShoppingCartLight } from 'react-icons/pi';
import { GoSearch } from 'react-icons/go';
import { useRouter } from 'next/navigation';
import { Container, Flex, InputField, LogoWhite } from '../reusables';
import { FiHeart } from 'react-icons/fi';
import Logo from '../reusables/Logo/LogoWhite';
import { BsHandbag } from 'react-icons/bs';
import { LuCircleUserRound } from 'react-icons/lu';
// import { CircleUserRound, Handbag } from 'lucide-react';
const NavMiddle = () => {
	const [showCart, setShowCart] = useState(false);
	const [searchVal, setSearchVal] = useState('');
	const handleSearch = () => {};
	const router = useRouter();
	return (
		<>
			<div className='grid grid-cols-3 items-center'>
				<div className='max-w-[240px] h-[48px]'>
					<Link href='/'>
						<LogoWhite />
					</Link>
				</div>

				<div className='relative w-full lg:max-w-[600px] justify-center'>
					<InputField
						name='search'
						placeholder='Search'
						value={searchVal}
						onChange={handleSearch}
						className={'w-full'}
					/>

					<div className='absolute top-[50%] translate-y-[-50%] right-[14px] group-focus-within:text-button text-borderBg text-2xl flex justify-center items-center cursor-pointer'>
						<GoSearch className='text-categroyMenu w-[20px] h-[20px]' />
					</div>
				</div>
				<Flex className='justify-end'>
					<Flex className='items-center gap-6 relative'>
						<Flex className='gap-2'>
							<BsHandbag className='w-[28px] h-[28px] text-white' />
						</Flex>
						<Flex
							className='cursor-pointer gap-2'
							// onClick={() => setShowCart(!showCart)}
						>
							<FiHeart className='w-[28px] h-[28px] text-white' />

							{/* {showCart && (
							<div className='absolute top-[54px] right-0 z-[99]'>
								<CartModal />
							</div>
						)} */}
						</Flex>
						<Flex className='gap-2'>
							<LuCircleUserRound className='w-[28px] h-[28px] text-white' />
						</Flex>
					</Flex>
				</Flex>
			</div>
		</>
	);
};

export default NavMiddle;
