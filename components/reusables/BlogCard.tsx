import React from 'react';
import Image from 'next/image';
import { ReadMore } from './buttons';

interface BlogCardProps {
	image: string;
	title: string;
	date: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ image, title, date }) => {
	return (
		<div className='bg-white rounded-md overflow-hidden shadow-md border border-gray-100'>
			<div className='relative w-full  h-96'>
				<Image src={image} alt={title} layout='fill' objectFit='cover' />
			</div>
			<div className='p-4 space-y-2'>
				<h3 className='font-semibold text-blogMain text-sm line-clamp-1 leading-snug'>
					{title}
				</h3>
				<p className='text-sm text-blogSecond'>{date}</p>
				<button className='mt-2 px-4 py-1 text-sm opacity-50 hover:opacity-100 font-medium border rounded-full hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer'>
					Read more
				</button>
			</div>
		</div>
	);
};

export default BlogCard;
