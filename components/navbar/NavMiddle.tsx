'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { GoSearch } from 'react-icons/go';
import { useRouter } from 'next/navigation';
import {  Flex, InputField, LogoWhite } from '../reusables';
import { FiHeart } from 'react-icons/fi';
import { BsHandbag } from 'react-icons/bs';
import { LuCircleUserRound } from 'react-icons/lu';
import { Badge } from './index';
import { useSelector } from 'react-redux';
import { useGetAllQuery } from '@/store/services/commonApi';

const NavMiddle = () => {
	const { data } = useGetAllQuery({ path: 'products' });

	const CartSliceData = useSelector((state: any) => state.cart);
	const WishlistSliceData = useSelector((state: any) => state.wishlist);
// console.log('WishlistSliceData', WishlistSliceData);
	const [searchVal, setSearchVal] = useState('');
	const [suggestions, setSuggestions] = useState<any[]>([]);
	const [userToken, setUserToken] = useState<string | null>(null);

	const router = useRouter();

	// Get token from localStorage
	useEffect(() => {
		if (typeof window !== "undefined") {
			const token = localStorage.getItem("token");
			if (token) setUserToken(token);
		}
	}, []);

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
					onChange={(e) => handleSearch(e.target.value)}
					className={'w-full focus:ring-0'}
				/>

				<div className='absolute top-[50%] translate-y-[-50%] right-[14px] flex justify-center items-center cursor-pointer'>
					<GoSearch className='text-categroyMenu w-[20px] h-[20px]' />
				</div>

				{/* Suggestions dropdown */}
				{suggestions && suggestions.length > 0 && (
					<div className='absolute top-8 left-0 right-0 bg-white text-black text-sm rounded-md shadow-md z-100 mt-1 max-h-64 overflow-y-auto'>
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

			<Flex className='justify-end'>
				<Flex className='items-center gap-6 relative'>
					<Link
						href='/cart'
						target='_blank'
						className='relative cursor-pointer inline-block'
					>
						<Badge>{CartSliceData?.totalItems}</Badge>
						<BsHandbag className='w-[28px] h-[28px] text-white' />
					</Link>
					<Link
						href='/wishlist'
						target='_blank'
						className='cursor-pointer relative'
					>
						<FiHeart className='w-[28px] h-[28px] text-white' />
						<Badge>{WishlistSliceData?.items.length}</Badge>
					</Link>
					<Link
						href={userToken ? '/profile' : '/login'}
						target='_blank'
						className='flex gap-2 cursor-pointer '
					>
						<LuCircleUserRound className='w-[28px] h-[28px] text-white' />
					</Link>
				</Flex>
			</Flex>
		</div>
	);
};

export default NavMiddle;
