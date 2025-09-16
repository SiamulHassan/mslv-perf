import React from 'react';

const SecondaryAddToCartBtn = ({ children, ...props }: any) => {
	return (
		<button {...props} className=' w-full sm:max-w-[160px] text-base flex justify-center items-center gap-2 bg-newArrivalBtn text-white py-2 rounded-lg hover:bg-orderNowBtn transition-colors font-medium cursor-pointer duration-200'>
			{children}
		</button>
	);
};

export default SecondaryAddToCartBtn;
