'use client';
import { topCategoriesData } from '@/app/api/fakeApi/topCategoryData';
import TopCatCard from './TopCatCard';
import Slider from 'react-slick';

// Import slick styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from 'next/link';


const TopCategories = () => {

	const settings = {
		dots: false,
    infinite: true,
    autoplay: true,
    speed: 4000,             
    autoplaySpeed: 4,        
    cssEase: "linear",       
    slidesToShow: 7,
    slidesToScroll: 1,       
    arrows: false,
    pauseOnHover: false, 
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 4,
				}
			},
			{
				breakpoint: 640,
				settings: {
					slidesToShow: 2,
				}
			}
		]
	};

	return (
		<section className='py-12'>
			{/* Title */}
			<h2 className='text-[28px] font-semibold mb-2'>Top Categories</h2>
			<hr className='border-subHeader mb-6' />

				<Slider {...settings}>
					{
						topCategoriesData?.map((cat: any) => (
							<Link href={cat.link} key={cat.id} className='px-2 cursor-pointer'>
								<TopCatCard category={cat} />
							</Link>
						))
					}
				</Slider>
		</section>
	);
};

export default TopCategories;
