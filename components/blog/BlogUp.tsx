import React from "react";
import { Flex, SocialLinks } from "../reusables";
import { socialLinks } from "@/app/api/fakeApi/blogDetails";

const BlogUp = () => {
	return (
		<Flex className='flex-col lg:flex-row gap-8 lg:gap-12 pt-10 font-primaryFont'>
			{/* left */}
			<div className='flex-1 '>
				<img
					src='/locals/top-categories/topcat-3.png'
					alt='blogup'
					className='w-full h-[600px] object-cover'
				/>
			</div>

			{/* right */}
			<div className='space-y-6 flex-1'>
				<div>
					<h1 className='text-3xl md:text-4xl font-bold text-blogMain leading-tight mb-4'>
						Mens Premium Blank T-shirt - Green |{' '}
						<span className='text-green-700'>
							Organic Ringspun Combed Compact Cotton
						</span>{' '}
						| 100% Cotton Basic T-shirt Combo Pack
					</h1>

					<p className='relative inline-block after:content-[""] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-0.5 after:bg-current after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out hover:after:scale-x-100'>
						June 02, 2025
					</p>
				</div>

				{/* Social Share */}
				<Flex className='items-center gap-4'>
					<span className='text-blogSecond font-medium'>Share Post :</span>
					<Flex className='items-center gap-3'>
						{
							socialLinks?.map((link) => (
								<SocialLinks key={link.id} icon={<link.icon />} link={link.link} />
							))
						}
					</Flex>
				</Flex>

				{/* Product Description */}

				<p className='text-lg font-semibold leading-relaxed mb-6'>
					MSLV Fashion Mens Premium Quality t-shirt that offers a much smoother,
					silky feel and more structured, mid-weight fit than the regular
					t-shirts.
				</p>

				<button className="mt-6 px-8 py-2 text-lg border border-[#000000] rounded-full">Read More</button>
			</div>
		</Flex>
	);
};

export default BlogUp;
