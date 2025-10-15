'use client';
import TopCatCard from './TopCatCard';
import Link from 'next/link';
import { slugify } from '@/lib/slugify';
import Marquee from 'react-fast-marquee';

const TopCategories = ({ catData }: any) => {
	const mapped = [...catData, ...catData, ...catData];
	return (
		<section className='py-12'>
			{/* Title */}
			<h2 className='text-[28px] font-semibold mb-2'>Top Categories</h2>
			<hr className='border-subHeader mb-6' />

			<Marquee pauseOnHover={true}>
				{mapped?.map((cat: any, index: number) => (
					<div className='w-[300px] h-[120px] mx-2 cursor-pointer' key={index}>
						<Link
							href={`/category/${slugify(cat?.name)}_${cat?.id}`}
							key={cat?.id}
						>
							<TopCatCard category={cat} />
						</Link>
					</div>
				))}
			</Marquee>
		</section>
	);
};

export default TopCategories;
