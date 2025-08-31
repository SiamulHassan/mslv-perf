import React from 'react';

const Badge = ({ children }: any) => {
	return (
		<div className='top-[-6px] right-[-6px] absolute w-[16px] h-[16px] rounded-full bg-colorBlack flex justify-center items-center text-white text-[10px] font-semibold'>
			{children}
		</div>
	);
};

export default Badge;
