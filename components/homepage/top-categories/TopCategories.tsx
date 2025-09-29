'use client';
import TopCatCard from './TopCatCard';
import Slider from 'react-slick';

// Import slick styles
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Link from 'next/link';
import { categoriesData } from '@/app/api/fakeApi/menuData';
import { slugify } from '@/lib/slugify';

const TopCategories = ({ catData }: any) => {
	// console.log('category datas::', catData);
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

			<Slider {...settings}>
				{mapped?.map((cat: any) => (
					<Link
						href={`/category/${slugify(cat?.name)}_${cat?.id}`}
						key={cat?.id}
						className='px-2 cursor-pointer'
					>
						<TopCatCard category={cat} />
					</Link>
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
			</Slider>
		</section>
	);
};

export default TopCategories;
