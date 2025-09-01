import React from 'react';
import {
	Flex,
	PrimaryHeading,
	PrimaryText,
	ReadMore,
	SecondaryText,
	SocialLinks,
} from '../reusables';
import { Camera, Facebook, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { socialLinks } from '@/app/api/fakeApi/blogDetails';

const BlogUp = () => {
	return (
		<Flex className='flex-col lg:flex-row gap-8 lg:gap-12 pt-10 font-primaryFont'>
			{/* left */}
			<div className='flex-1 '>
				<img
					src='/locals/t-shirt-1.jpg'
					alt='blogup'
					className='w-full h-[600px] object-cover object-top'
				/>
			</div>

			{/* right */}
			<div className='space-y-6 flex-1'>
				<div>
					<PrimaryHeading className='mb-4'>
						Mens Premium Blank T-shirt - Green | Organic Ringspun Combed Compact
						Cotton | 100% Cotton Basic T-shirt Combo Pack
					</PrimaryHeading>

					<p className='relative inline-block after:content-[""] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-0.5 after:bg-current after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out hover:after:scale-x-100'>
						June 02, 2025
					</p>
					<p className='relative inline-block after:content-[""] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-0.5 after:bg-current after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out hover:after:scale-x-100 hover:after:origin-left after:origin-right'>
						June 02, 2025
					</p>
				</div>

				{/* Social Share */}
				<Flex className='items-center gap-4'>
					<p>Share Post :</p>
					<Flex className='items-center gap-3'>
						{socialLinks?.map(link => (
							<SocialLinks
								key={link.id}
								icon={<link.icon />}
								link={link.link}
							/>
						))}
					</Flex>
				</Flex>

				{/* Product Description */}

				<PrimaryText className='mb-6'>
					MSLV Fashion Mens Premium Quality t-shirt that offers a much smoother,
					silky feel and more structured, mid-weight fit than the regular
					t-shirts.
				</PrimaryText>
				<ReadMore url={`blog/ik343`}>Read More</ReadMore>
			</div>
		</Flex>
	);
};

export default BlogUp;
