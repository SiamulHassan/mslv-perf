import React from 'react';
import { BlogCard } from '@/components/reusables';
import { blogs } from '@/app/api/fakeApi/blogs';

const BlogGrid: React.FC = () => {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 pt-10 mb-section gap-4 md:gap-6 font-primaryFont'>
			{blogs.map((product, index) => (
				<BlogCard
					key={index}
					image={product.image}
					title={product.title}
					date={product.date}
				/>
			))}
		</div>
	);
};

export default BlogGrid;
