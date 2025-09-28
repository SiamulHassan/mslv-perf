import React from 'react';
import { IoCartOutline } from 'react-icons/io5';

const BuyNow = ({ children, ...props }: any) => {
	return (
		<button {...props} className='w-full sm:max-w-[160px] text-base flex justify-center items-center gap-2 bg-black text-white py-2 rounded-md hover:bg-[#000000cb] transition-colors font-medium cursor-pointer duration-200'>
			{children}
		</button>
	);
};

export default BuyNow;
//