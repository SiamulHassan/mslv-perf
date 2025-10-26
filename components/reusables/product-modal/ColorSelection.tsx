import React from 'react';
import Flex from '../Flex';

const ColorSelection = ({ colors, handleColorSelect, selectedColor }: any) => {
	return (
		<div className='mb-6'>
			<Flex className='gap-2 items-center'>
				<h6 className='text-2xl text-[#00000099] relative'>Color:</h6>
				{colors?.map((clr: string, index: number) => (
					<button
						key={index}
						onClick={() => handleColorSelect(clr)}
						className={`w-5 h-5 rounded-full border-2 transition-all duration-200 cursor-pointer ${
							selectedColor === clr
								? 'border-gray-800 scale-105 shadow-lg'
								: 'border-gray-300 hover:border-gray-400'
						} ${clr === '#FFFFFF' ? 'shadow-inner' : ''}`}
						style={{ backgroundColor: clr }}
						title={clr}
					/>
				))}
			</Flex>
		</div>
	);
};

export default ColorSelection;

// import React from 'react';
// import Flex from '../Flex';

// const ColorSelection = ({ colors,handleColorSelect,selectedColor }: any) => {
// 	return (
// 		<div className='mb-6'>
// 			<Flex className='gap-2 items-center'>
// 				<h6 className='text-2xl text-[#00000099] relative'> Color: </h6>
// 				{colors?.map((color: any) => (
// 					<button
// 						key={color.id}
// 						onClick={() => handleColorSelect(color.name)}
// 						className={`w-4 h-4 rounded-full border-2 transition-all duration-200 cursor-pointer ${
// 							selectedColor === color.name
// 								? 'border-gray-800 scale-105 shadow-lg'
// 								: 'border-gray-300 hover:border-gray-400'
// 						} ${color.hex === '#FFFFFF' ? 'shadow-inner' : ''}`}
// 						style={{ backgroundColor: color.hex }}
// 						title={color.name}
// 					/>
// 				))}
// 			</Flex>
// 		</div>
// 	);
// };

// export default ColorSelection;
