import React from 'react';
import Flex from '../Flex';

const SizeSelection = ({ sizes, handleSizeSelect, selectedSize }: any) => {
	return (
		<div className='mb-6'>
			<Flex className='gap-2 items-center'>
				<h6 className='text-2xl text-[#00000099] relative'>
					<span className='text-red-600 absolute top-[-10px]'>*</span> Size:
				</h6>
				{sizes?.map((sizeVal: string, index: number) => (
					<button
						key={index}
						onClick={() => handleSizeSelect(sizeVal)}
						className={`px-2 py-1 text-sm font-semibold border-2 rounded-sm duration-200 cursor-pointer ${
							selectedSize === sizeVal
								? 'bg-[#00000066] text-white border-transparent'
								: 'text-gray-700 border-[#00000066] hover:border-gray-400'
						}`}
					>
						{sizeVal}
					</button>
				))}
			</Flex>
		</div>
	);
};

export default SizeSelection;

// import React from 'react';
// import Flex from '../Flex';

// const SizeSelection = ({ sizes, handleSizeSelect, selectedSize }: any) => {
// 	return (
// 		<div className='mb-6'>
// 			<Flex className='gap-2 items-center'>
// 				<h6 className='text-2xl text-[#00000099] relative'>
// 					<span className='text-red-600 absolute top-[-10px]'>*</span> Size:
// 				</h6>
// 				{sizes?.map((size: any) => (
// 					<button
// 						key={size.id}
// 						onClick={() => handleSizeSelect(size.value)}
// 						className={`px-2 py-1 text-sm font-semibold border-2 rounded-sm duration-200 cursor-pointer ${
// 							selectedSize === size.value
// 								? 'bg-[#00000066] text-white border-transparent'
// 								: 'text-gray-700 border-[#00000066] hover:border-gray-400'
// 						}`}
// 					>
// 						{size.value}
// 					</button>
// 				))}
// 			</Flex>
// 		</div>
// 	);
// };

// export default SizeSelection;
