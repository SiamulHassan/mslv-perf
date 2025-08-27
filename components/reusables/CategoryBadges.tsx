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
			<Flex
				className={`items-center gap-6 p-[2px] w-fit font-primary font-semibold text-[28px] text-[#ffffff] ${className}`}
			>
				<span className='inline-block pl-4'>{label}</span>
				<span className={`p-2 bg-[#ffffff] ${iconColor}`}>{icon}</span>
			</Flex>

			<p className={`mt-1 mb-4 w-full h-[2px] ${className}`}></p>
		</>
	);
};

export default CategoryBadges;
