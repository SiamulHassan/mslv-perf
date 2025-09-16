'use client';
import React, { useRef } from 'react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useGetAllQuery } from '@/store/services/commonApi';
import Link from 'next/link';

const data = [{ img: './locals/b-1.jpg' }, { img: './locals/b-2.jpg' }];
const BannerSlider = ({ homeBannerData }: any) => {
	// const datat = useGetAllQuery({ path: 'home-banners' });
	// console.log('data of bann44er:', homeBannerData);
	const swiperRef = useRef<SwiperCore>(null);
	return (
		<div className='relative'>
			<Swiper
				slidesPerView={1}
				modules={[Autoplay, Pagination, Navigation]}
				pagination={{
					clickable: true,
					renderBullet: (index, className) => {
						return `<span class="${className}"></span>`;
					},
				}}
				navigation={true}
				autoplay={{
					delay: 4000,
				}}
				// loop={true}
				onSwiper={swiper => (swiperRef.current = swiper)}
				className='homeSlider'
			>
				{/* h-[28vh] xs:h-[33vh] sm:h-[42vh] md:h-[50vh] lg:h-[48vh] xl:h-[58vh] */}
				{homeBannerData?.map((imgs: any, i: number) => (
					<SwiperSlide key={i}>
						<Link href={imgs?.link || '/'} style={{width: '100%', display: 'block'}}>
							<div
								className='h-[210px] xs:h-[280px] sm:h-[350px] md:h-[440px] xl:h-[526px] bg-cover bg-center bg-no-repeat'
								style={{
									backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.1)), url(${imgs?.image})`,
								}}
							></div>
						</Link>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	);
};

export default BannerSlider;
