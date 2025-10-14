import React from 'react';

const BtnSecondary = ({
	children,
	onClick,
	disabled,
}: {
	children: any;
	onClick?: any;
	disabled?: any;
}) => {
	return (
		<button
			className='flex items-center bg-white gap-2 border-2 border-commonBorderColor px-2 md:px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor cursor-pointer'
			onClick={onClick}
		>
			{children}
		</button>
	);
};

export default BtnSecondary;
