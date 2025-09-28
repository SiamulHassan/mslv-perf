import React from 'react';
import { BlogCard } from '@/components/reusables';
import getAll from '@/lib/ssr/getAll';

const BlogGrid = async () => {
	const blogDatas = await getAll({ path: 'blogs' });
// console.log(blogDatas);
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 pt-10 mb-section gap-4 md:gap-6 font-primaryFont'>
			{blogDatas.map((product: any) => (
				<BlogCard
					key={product?.id}
					id={product?.id}
					image={product?.image}
					title={product?.title}
					date={product?.date}
				/>
			))}
		</div>
	);
};

export default BlogGrid;
