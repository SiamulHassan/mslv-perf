import { cn } from '@/lib/utils';
import React from 'react';
import { BsCartPlus } from 'react-icons/bs';

type ButtonProps = {
	buttonName: string;
	onClick: () => void;
	buttonColor?: string;
	hasIcon?: boolean;
};

const CartButton = ({
	buttonName,
	onClick,
	buttonColor,
	hasIcon = false,
}: ButtonProps) => {
	return (
		// <div className='flex justify-center items-center gap-2'>
		<button
			onClick={onClick}
			className={cn(
				`px-1 lg:px-4 py-3 w-full font-primary font-medium text-base text-white rounded-[14px] duration-200 cursor-pointer flex justify-center items-center gap-2 ${buttonColor}`
			)}
		>
			{hasIcon && <BsCartPlus className='text-[20px]' />}
			{buttonName}
		</button>
		// </div>
	);
};

export default CartButton;
