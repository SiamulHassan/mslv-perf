'use client';
import React, { useState, useRef } from 'react';
import { Flex } from '../reusables';
import { productCartPageImg } from '@/app/api/fakeApi/productCartPageData';

// Product image interface with strict typing
interface ProductImage {
	readonly id: string;
	readonly image: string;
	readonly alt: string;
}

// Component props interface
interface ProductMockupProps {}

const ProductImageArea: React.FC<ProductMockupProps> = () => {
	const [activeIndex, setActiveIndex] = useState<number>(0);
	const [isZoomed, setIsZoomed] = useState<boolean>(false);
	const swiperRef = useRef<any>(null);

	// Handle main image click for zoom
	const handleMainImageClick = (): void => {
		setIsZoomed(true);
	};

	const handleZoomOverlayClick = (
		e: React.MouseEvent<HTMLDivElement>
	): void => {
		// Only close if clicking on the overlay itself, not the image
		if (e.target === e.currentTarget) {
			setIsZoomed(false);
		}
	};

	// Handler with proper typing
	const handleThumbnailClick = (index: number): void => {
		setActiveIndex(index);
		if (swiperRef.current && swiperRef.current.slideTo) {
			swiperRef.current.slideTo(index);
		}
	};

	return (
		<div className='p-2 border border-[#00000088] h-fit'>
			<div className='swiper-wrapper'>
				{productCartPageImg?.map((image: ProductImage, index: number) => (
					<div
						key={image.id}
						className={`swiper-slide ${
							index === activeIndex && 'swiper-slide-active'
						}`}
					>
						{/* Product Image */}
						<img
							src={image.image}
							alt={image.alt}
							loading='lazy'
							onClick={handleMainImageClick}
							className='w-full md:w-[450px] sm:h-[500px] md:h-[200px] lg:h-[400px] transition-transform duration-300'
						/>
					</div>
				))}
			</div>

			{/* Thumbnail Gallery */}
			<Flex className=' gap-4 justify-center p-5'>
				{productCartPageImg?.map((image: ProductImage, index: number) => (
					<button
						key={image.id}
						onClick={() => handleThumbnailClick(index)}
						className={`relative overflow-hidden transition-all duration-300 transform cursor-pointer ${
							activeIndex === index
								? 'ring-2 ring-blue-500 scale-110 shadow-lg'
								: 'hover:shadow-md'
						}`}
					>
						<img
							loading='lazy'
							src={image.image}
							alt={image.alt}
							className='w-24 lg:h-24'
						/>
					</button>
				))}
			</Flex>
			{isZoomed && (
				<div
					className='px-[16px] md:px-0 fixed inset-0 bg-[#00000077] z-50 flex items-center justify-center cursor-zoom-out'
					onClick={handleZoomOverlayClick}
				>
					<div className='relative sm:h-[700px] flex items-center justify-center'>
						{/* Close button */}
						<button
							onClick={() => setIsZoomed(false)}
							className='absolute -top-12 right-1 text-white text-2xl hover:text-gray-300 transition-colors z-10 cursor-pointer'
						>
							X
						</button>

						{/* Zoomed Image */}
						<img
							src={productCartPageImg[activeIndex].image}
							alt={productCartPageImg[activeIndex].alt}
							className='max-w-full max-h-full object-contain transition-transform duration-300 cursor-default'
							onClick={e => e.stopPropagation()} // Prevent closing when clicking on image
						/>
					</div>
				</div>
			)}
		</div>
	);
};

export default ProductImageArea;
