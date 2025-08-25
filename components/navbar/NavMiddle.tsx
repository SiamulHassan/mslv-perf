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
import { Container, Flex, InputField } from '../reusables';
import { CircleUserRound, Handbag } from 'lucide-react';
import { FiHeart } from 'react-icons/fi';
const NavMiddle = () => {
	const [showCart, setShowCart] = useState(false);
	const [searchVal, setSearchVal] = useState('');
	const handleSearch = () => {};
	const router = useRouter();
	return (
		<>
			<div className='grid grid-cols-3 items-center'>
				<div className='h-[48px]'>
					<Link href='/'>
						<Image
							src='/logo.png'
							width={0}
							height={0}
							sizes='(max-width: 768px)'
							alt='logo image'
							className='w-auto h-full object-contain'
						/>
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
							<Handbag className='w-[28px] h-[28px] text-white' />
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
							<CircleUserRound className='w-[28px] h-[28px] text-white' />
						</Flex>
					</Flex>
				</Flex>
			</div>
		</>
	);
};

export default NavMiddle;
