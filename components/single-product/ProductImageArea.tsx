'use client';
import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import { Flex } from '../reusables';

// Import slick styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ProductImageArea = ({ data }: any) => {
	console.log('ProductImageArea data:', data);
	const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
	useEffect(() => {
		if (data?.images?.length > 0) {
			setSelectedImage(data.images[0]);
		}
	}, [data]);
	const [isZoomed, setIsZoomed] = useState(false);

	// Handle main image click for zoom modal
	const handleMainImageClick = (): void => {
		setIsZoomed(true);
	};

	const handleZoomOverlayClick = (e: React.MouseEvent<HTMLDivElement>): void => {
		if (e.target === e.currentTarget) {
			setIsZoomed(false);
		}
	};

	return (
		<Flex className='p-2 border border-[#00000088] w-full sm:w-fit h-fit items-start gap-2'>

			{/* Thumbnail Gallery */}
			<Flex className="flex-col gap-2 justify-center">
				{
					data?.images?.map((image: any, i: any) => (
						<button
							key={`thumb-${i}`}
							onClick={() => { setSelectedImage(image) }}
							className={`relative overflow-hidden transition-all duration-300 transform cursor-pointer border-2 rounded ${selectedImage === image.image
								? 'border-blue-500 scale-105 shadow-lg'
								: 'border-transparent hover:border-gray-300'
								}`}
						>
							<img
								loading='lazy'
								src={image}
								alt={image}
								className='w-20 h-16 lg:w-24 lg:h-20 object-cover rounded'
							/>
						</button>
					))
				}
			</Flex>

			{/* Main Image Slider */}
			<div className=" w-full lg:w-[400px] xl:w-[600px] overflow-hidden">
				<Slider
					dots={false}
					infinite={false}
					speed={500}
					slidesToShow={1}
					slidesToScroll={1}
					adaptiveHeight={false}
					arrows={false}
				>
					<img
						loading='lazy'
						src={selectedImage}
						alt="images"
						onClick={handleMainImageClick} />
				</Slider>
			</div>

			{/* Zoom Modal */}
			{isZoomed && (
				<div
					className='px-[16px] md:px-0 fixed inset-0 bg-[#00000077] z-50 flex items-center justify-center cursor-zoom-out'
					onClick={handleZoomOverlayClick}
				>
					<div className='relative sm:h-[700px] flex items-center justify-center'>
						<button
							onClick={() => setIsZoomed(false)}
							className='absolute -top-12 right-1 text-white text-2xl hover:text-gray-300 transition-colors z-10 cursor-pointer'
						>
							✕
						</button>
						<img
							loading='lazy'
							src={selectedImage}
							alt="Zoomed product image"
							className='max-w-full max-h-full object-contain transition-transform duration-300 cursor-default'
							onClick={e => e.stopPropagation()}
						/>
					</div>
				</div>
			)}
		</Flex>
	);
};

export default ProductImageArea;