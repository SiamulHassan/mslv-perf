import React from 'react';
import Flex from '../Flex';

const PriceRating = ({
	renderStars,
	regularPrice,
	sellPrice,
	discount,
	ratingAverage = 0,
	ratingCount = 0,
}: any) => {
	return (
		<Flex className='flex-col sm:flex-row sm:items-center my-4'>
			{/* Prices */}
			<Flex className='items-center gap-2 sm:border-r sm:pr-5 border-[#00000044]'>
				{regularPrice && (
					<span className='text-base text-[#00000066] line-through'>
						৳{regularPrice}
					</span>
				)}
				<span className='text-xl font-bold text-gray-900'>
					৳{sellPrice ?? regularPrice}
				</span>
				{discount ? (
					<span className='text-sm text-red-500 font-semibold'>
						-{discount}%
					</span>
				) : null}
			</Flex>

			{/* Rating */}
			<Flex className='items-center gap-4 text-sm text-black sm:border-r sm:px-5 border-[#00000044]'>
				<Flex className='items-center gap-1'>
					<span className='font-medium'>Rating:</span>
					<Flex className='items-center gap-1'>
						{renderStars(ratingAverage ?? 0)}
						<span className='ml-1 text-[#00000066]'>
							({(ratingAverage ?? 0).toFixed(1)}
							{ratingCount ? `, ${ratingCount}` : ''})
						</span>
					</Flex>
				</Flex>
			</Flex>

			{/* Example static views */}
			<Flex className='items-center gap-1 sm:border-r sm:px-5 border-[#00000044]'>
				<span className='font-medium text-black'>Views:</span>
				<span className='text-[#00000066]'>3004</span>
			</Flex>
		</Flex>
	);
};

export default PriceRating;

// import React from 'react';
// import Flex from '../Flex';

// const PriceRating = ({ renderStars, regularPrice, sellPrice, discount, rating }: any) => {
// 	return (
// 		<Flex className='flex-col sm:flex-row sm:items-center my-4 '>
// 			<Flex className='items-center gap-2 sm:border-r sm:pr-5 border-[#00000044]'>
// 				{
// 					regularPrice && (
// 						<span className='text-base text-[#00000066] line-through'>৳{regularPrice}</span>
// 					)
// 				}
// 				<span className='text-xl font-bold text-gray-900'>৳{sellPrice}</span>
// 			</Flex>
// 			<Flex className='items-center gap-4 text-sm text-black sm:border-r sm:px-5 border-[#00000044]'>
// 				<Flex className='items-center gap-1'>
// 					<span className='font-medium'>Rating:</span>
// 					<Flex className='items-center gap-1'>
// 						{renderStars(4)}
// 						<span className='ml-1 text-[#00000066]'>(150)</span>
// 					</Flex>
// 				</Flex>
// 			</Flex>
// 			<Flex className='items-center gap-1 sm:border-r sm:px-5 border-[#00000044]'>
// 				<span className='font-medium text-black'>Views:</span>
// 				<span className='text-[#00000066]'>3004</span>
// 			</Flex>
// 		</Flex>
// 	);
// };

// export default PriceRating;
