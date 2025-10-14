'use client';
import TopCatCard from './TopCatCard';
import Slider from 'react-slick';
import Link from 'next/link';
import { slugify } from '@/lib/slugify';
import Marquee from 'react-fast-marquee';

const TopCategories = ({ catData }: any) => {
	const mapped = [...catData, ...catData, ...catData];
	const settings = {
		dots: false,
		infinite: true,
		autoplay: true,
		speed: 4000,
		autoplaySpeed: 4,
		cssEase: 'linear',
		slidesToShow: 6,
		slidesToScroll: 1,
		arrows: false,
		pauseOnHover: false,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 4,
				},
			},
			{
				breakpoint: 640,
				settings: {
					slidesToShow: 2,
				},
			},
		],
	};
	// const parents = categoriesData?.filter((cat: any) => !cat.parentCategory);
	return (
		<section className='py-12'>
			{/* Title */}
			<h2 className='text-[28px] font-semibold mb-2'>Top Categories</h2>
			<hr className='border-subHeader mb-6' />

			<Marquee pauseOnHover={true}>
				{mapped?.map((cat: any, index: number) => (
					<div className='w-[300px] h-[200px] mx-2 cursor-pointer' key={index}>
						<Link
							href={`/category/${slugify(cat?.name)}_${cat?.id}`}
							key={cat?.id}
						>
							<TopCatCard category={cat} />
						</Link>
					</div>
				))}
				{/* {parents?.slice(0, 7).map((cat: any) => (
					<Link
						href={`/category/${slugify(cat?.name)}`}
						key={cat?._id}
						className='px-2 cursor-pointer'
					>
						<TopCatCard category={cat} />
					</Link>
				))} */}
			</Marquee>
		</section>
	);
};

export default TopCategories;
