import { cn } from '@/lib/utils';
import React from 'react';
import { BsCartPlus } from 'react-icons/bs';

type ButtonProps = {
	buttonName: string;
	onClick: () => void;
	buttonColor?: string;
	hasIcon?: boolean;
	gridColBtnDesign?: string;
};

const CartButton = ({
	buttonName,
	onClick,
	buttonColor,
	hasIcon = false,
	gridColBtnDesign
}: ButtonProps) => {
	return (
		// <div className='flex justify-center items-center gap-2'>
		<button
			onClick={onClick}
			className={cn(
				`px-1 lg:px-4 py-2 w-full font-primary font-light text-sm text-white rounded-md duration-200 cursor-pointer flex justify-center items-center gap-2 ${gridColBtnDesign} ${buttonColor}`
			)}
		>
			{hasIcon && <BsCartPlus className='text-[20px]' />}
			{buttonName}
		</button>
		// </div>
	);
};

export default CartButton;
