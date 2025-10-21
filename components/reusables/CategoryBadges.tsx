import React from 'react';
import Flex from './Flex';

type categoryBadgeProps = {
	label: string;
	icon: React.ReactNode;
	className?: string;
	iconColor?: string;
};

const CategoryBadges = ({
	label,
	icon,
	className,
	iconColor,
}: categoryBadgeProps) => {
	return (
		<>
			<div className={`relative w-fit overflow-hidden ${className}`}>
				{/* border animated  animate-gradient */}
				<div className='absolute inset-0 p-[2px] bg-[length:200%_200%]'>
					<div className={`w-full h-full ${className}`} />
				</div>

				<Flex className='relative z-10 items-stretch gap-6 px-4 py-2 font-primary capitalize font-semibold text-[28px] text-white'>
					<span>{label}</span>
					<span className={`p-2 bg-white ${iconColor}`}>{icon}</span>
				</Flex>
			</div>
			{/* border */}
			<p className={`mt-1 mb-4 w-full h-[2px] ${className}`}></p>
		</>
	);
};

export default CategoryBadges;
