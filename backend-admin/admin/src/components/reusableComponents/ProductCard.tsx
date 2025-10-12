'use client';

import Link from 'next/link';
import { FC, ReactNode, MouseEventHandler } from 'react';

type ProductCardProps = {
	title: string;
	icon: ReactNode;
	bgColor: string; // title button bg color
	textColor: string; // text color
	borderColor: string; // border + icon color
	link?: string;
	onClick?: MouseEventHandler<HTMLAnchorElement>;
};

const ProductCard: FC<ProductCardProps> = ({
	title,
	icon,
	bgColor,
	textColor,
	borderColor,
	link,
	onClick,
}) => {
	return (
		<div
			className={`
        flex items-center justify-between 
        gap-3 px-3 py-3 rounded-lg shadow-md bg-box
        md:gap-4 md:px-4 md:py-4 md:rounded-xl 
        lg:gap-0  lg:py-4 lg:rounded-2xl 
      `}
		>
			{/* Title button */}
			<Link
				href={link || '#'}
				onClick={onClick}
				className={`
          w-[200px] text-center px-3 py-1.5 cursor-pointer text-sm font-normal border-2 rounded-2xl
          ${bgColor} ${textColor} ${borderColor} transition hover:opacity-90
          md:px-4 md:py-2 md:text-base md:rounded-3xl
          lg:px-2 2xl:px-4
        `}
			>
				{title}
			</Link>

			{/* Icon box */}
			<div
				className={`
          p-1.5 rounded-md shadow-sm ${bgColor} ${borderColor}
          md:p-2 md:rounded-lg
          lg:p-3 lg:rounded-xl
        `}
			>
				{icon}
			</div>
		</div>
	);
};

export default ProductCard;
