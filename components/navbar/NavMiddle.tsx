'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { GoSearch } from 'react-icons/go';
import { useRouter } from 'next/navigation';
import { Container, Flex, InputField, LogoWhite } from '../reusables';
import { FiHeart } from 'react-icons/fi';
import { BsHandbag } from 'react-icons/bs';
import { LuCircleUserRound } from 'react-icons/lu';
import { Badge } from './index';
import { useSelector } from 'react-redux';
// import { CircleUserRound, Handbag } from 'lucide-react';
const NavMiddle = () => {
	const CartSliceData = useSelector((state: any) => state.cart);
	// console.log('CartSliceData', CartSliceData);
	const [searchVal, setSearchVal] = useState('');

	const router = useRouter()

	const handleSearch = () => { };

	const [userToken, setUserToken] = useState<string | null>(null);

	useEffect(() => {
		if (typeof window !== "undefined") {
			const token = localStorage.getItem("token");
			if (token) {
				setUserToken(token);
			} else {
				router.push("/login")
			}
		}
	}, []);


	return (
		<div className='w-full grid grid-cols-[max-content_1fr_max-content] items-center gap-x-4'>
			<div className='max-w-[240px] text-white'>
				<Link href='/'>
					<LogoWhite />
				</Link>
			</div>

			<div className='relative w-full lg:max-w-[400px] xl:max-w-[600px] justify-self-center'>
				<InputField
					name='search'
					placeholder='Search'
					value={searchVal}
					onChange={handleSearch}
					className={'w-full focus:ring-0'}
				/>

				<div className='absolute top-[50%] translate-y-[-50%] right-[14px] group-focus-within:text-button text-borderBg text-2xl flex justify-center items-center cursor-pointer'>
					<GoSearch className='text-categroyMenu w-[20px] h-[20px]' />
				</div>
			</div>
			<Flex className='justify-end'>
				<Flex className='items-center gap-6 relative'>
					<Link
						href='/cart'
						target='_blank'
						className='relative cursor-pointer inline-block'
						// onClick={() => setShowCart(!showCart)}
					>
						<Badge>{CartSliceData?.totalItems}</Badge>
						<BsHandbag className='w-[28px] h-[28px] text-white' />
						{/* {showCart && (
							<div className='absolute top-[54px] right-0 z-[99]'>
								<CartModal />
							</div>
						)} */}
					</Link>
					<Link
						href='/wishlist'
						target='_blank'
						className='cursor-pointer relative'
					>
						<FiHeart className='w-[28px] h-[28px] text-white' />
						<Badge>
							{CartSliceData?.totalItems}
						</Badge>
					</Link>
					<Link
						href={userToken ? "/profile" : "/login"}
						target='_blank'
						className='flex gap-2 cursor-pointer '>
						<LuCircleUserRound className='w-[28px] h-[28px] text-white' />
					</Link>
				</Flex>
			</Flex>
		</div>
	);
};

export default NavMiddle;
