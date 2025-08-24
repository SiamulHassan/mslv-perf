'use client';
import React, { useState } from 'react';
// import { Flex, InputField, PrimaryText, TextBase } from '../reusables';
import Image from 'next/image';
import Link from 'next/link';
import { IoSearchOutline } from 'react-icons/io5';
import { GoHistory } from 'react-icons/go';
import { PiShoppingCartLight } from 'react-icons/pi';
// import { IoSearchOutline } from 'react-icons/io5';
// import { GoHistory } from 'react-icons/go';
// import { PiShoppingCartLight } from 'react-icons/pi';
// import SecondaryText from '../reusables/SecondaryText';
// import { CartModal } from '../CartModal';
import { useRouter } from 'next/navigation';
import { Container, Flex, InputField } from '../reusables';
const NavMiddle = () => {
	const [showCart, setShowCart] = useState(false);
	const [searchVal, setSearchVal] = useState('');
	const handleSearch = () => {};
	const router = useRouter();
	return (
		<div className='w-full container mx-auto'>
			<Flex className='gap-[40px] lg:gap-[100px] xl:gap-[180px] items-center '>
				<div className='h-[65px]'>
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

				<Flex className='h-full w-full gap-8 items-end'>
					<div className='grow relative'>
						<InputField
							name='search'
							placeholder='Search'
							value={searchVal}
							onChange={handleSearch}
							className={
								'ring-0 focus:ring-0 border-2 focus:border-secondaryColor'
							}
						/>

						<div className='w-[55px] h-[42px] absolute top-0 right-[1px] bg-black group-focus-within:text-button text-borderBg text-2xl flex justify-center items-center cursor-pointer rounded-sm'>
							<IoSearchOutline className='text-white text-2xl' />
						</div>
					</div>

					<Flex className='items-end gap-8 relative'>
						<Flex className='items-end gap-2'>
							<GoHistory className='text-[38px] text-secondaryColor' />
						</Flex>
						<Flex
							className='cursor-pointer items-end gap-2'
							// temporary redirect
							// onClick={() => router.push('/cart')}
							onClick={() => setShowCart(!showCart)}
						>
							<PiShoppingCartLight className='text-[38px] text-secondaryColor' />

							{/* {showCart && (
							<div className='absolute top-[54px] right-0 z-[99]'>
								<CartModal />
							</div>
						)} */}
						</Flex>
						{/* <div></div> */}
					</Flex>
				</Flex>
			</Flex>
		</div>
	);
};

export default NavMiddle;
