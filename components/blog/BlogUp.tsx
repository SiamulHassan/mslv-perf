import React from 'react';
import { Flex, PrimaryHeading, PrimaryText, SocialLinks } from '../reusables';
import { socialLinks } from '@/app/api/fakeApi/blogDetails';
import Link from 'next/link';
import getAll from '@/lib/ssr/getAll';
import parse from 'html-react-parser';
import { b } from 'framer-motion/client';

const BlogUp = async () => {

	const blogData = await getAll({ path: 'blogs' });

	const blogImg = blogData[0]?.image.replace(/<\/?p>/g, "");

	return (
		<Flex className='flex-col lg:flex-row gap-10 lg:gap-16 pt-12 font-primaryFont'>
			{/* Left - Image */}
			<div className='flex-1'>
				<div className='overflow-hidden rounded-md shadow-md'>
					<img
						src={blogImg}
						alt='blogup'
						className='w-full h-[500px] lg:h-[600px] object-cover hover:scale-105 transition-transform duration-500'
					/>
				</div>
			</div>

			{/* Right - Content */}
			<div className='flex-1 space-y-8 flex flex-col justify-center'>
				{/* Title & Date */}
				<div className='space-y-3'>
					<PrimaryHeading className='leading-snug text-[22px] lg:text-[26px] font-semibold'>
						{parse(blogData[0]?.title)}
					</PrimaryHeading>

					<p className="text-sm text-gray-600 relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-0.5 after:bg-current after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out hover:after:scale-x-100">
						{blogData[0]?.createdAt.split('T')[0]}
					</p>
				</div>

				{/* Social Share */}
				<Flex className='items-center gap-4'>
					<span className='text-blogSecond font-medium'>Share Post :</span>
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
				<PrimaryText className='text-gray-700 leading-relaxed'>
					{
						parse(blogData[0]?.content)
					}
				</PrimaryText>

				{/* CTA Button */}
				<Link href={`/blog/${blogData[0]?.id}`}>
					<button className='px-8 py-2 text-base font-medium border border-black rounded-full hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer'>
						Read More
					</button>
				</Link>
			</div>
		</Flex>
	);
};

export default BlogUp;
