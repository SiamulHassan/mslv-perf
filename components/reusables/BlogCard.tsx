'use client';
import { useRouter } from 'next/navigation';
import React from 'react';

interface BlogCardProps {
	id: string;
	image: string;
	title: string;
	date: string;
}

const BlogCard = ({ image, title, date, id }: BlogCardProps) => {
	const router = useRouter()
	const handleClick = () => {
		router.push(`/blog/${id}`)
	}

	return (
		<div className='bg-white rounded-md shadow-md border border-gray-100'>
			<img src={image} alt={title} className='w-full h-[500px]' />
			<div className='p-4 space-y-2'>
				<h3 className='font-semibold text-blogMain text-sm line-clamp-1 leading-snug'>
					{title}
				</h3>
				<p className='text-sm text-blogSecond'>{date}</p>
				<button onClick={handleClick} className='mt-2 px-4 py-1 text-sm opacity-50 hover:opacity-100 font-medium border rounded-full hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer'>
					Read more
				</button>
			</div>
		</div>
	);
};

export default BlogCard;
