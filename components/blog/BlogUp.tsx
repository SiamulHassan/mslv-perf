import React from "react";
import { Flex } from "../reusables";
import { Camera, Facebook, Instagram, Linkedin } from "lucide-react";

const BlogUp = () => {
  return (
		<Flex className='flex-col lg:flex-row gap-8 lg:gap-12 pt-10 font-primaryFont'>
			{/* left */}
			<div className='flex-1 '>
				<img
					src='/locals/top-categories/topcat-3.png'
					alt='blogup'
					className='w-full h-[400px] object-cover'
				/>
			</div>

			{/* right */}
			<div className='space-y-6 flex-1'>
				<div>
					<h1 className='text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4'>
						Mens Premium Blank T-shirt - Green |{' '}
						<span className='text-green-700'>
							Organic Ringspun Combed Compact Cotton
						</span>{' '}
						| 100% Cotton Basic T-shirt Combo Pack
					</h1>

					<p className='relative inline-block after:content-[""] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-0.5 after:bg-current after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out hover:after:scale-x-100'>
						June 02, 2025
					</p>
					<p className='relative inline-block after:content-[""] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-0.5 after:bg-current after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out hover:after:scale-x-100 hover:after:origin-left after:origin-right'>
						June 02, 2025
					</p>
				</div>

				{/* Social Share */}
				<Flex className='items-center space-x-4'>
					<span className='text-gray-700 font-medium'>Share Post :</span>
					<Flex className='space-x-3'>
						<button className='w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors'>
							<Facebook size={20} />
						</button>
						<button className='w-10 h-10 bg-blue-800 text-white rounded-lg flex items-center justify-center hover:bg-blue-900 transition-colors'>
							<Linkedin size={20} />
						</button>
						<button className='w-10 h-10 bg-pink-600 text-white rounded-lg flex items-center justify-center hover:bg-pink-700 transition-colors'>
							<Instagram size={20} />
						</button>
						<button className='w-10 h-10 bg-gray-600 text-white rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors'>
							<Camera size={20} />
						</button>
					</Flex>
				</Flex>

				{/* Product Description */}

				<p className='text-lg font-semibold leading-relaxed mb-6'>
					MSLV Fashion Mens Premium Quality t-shirt that offers a much smoother,
					silky feel and more structured, mid-weight fit than the regular
					t-shirts.
				</p>
			</div>
		</Flex>
	);
};

export default BlogUp;
