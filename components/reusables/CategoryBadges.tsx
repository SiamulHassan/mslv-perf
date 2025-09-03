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
		<div>
			<div className={`relative w-fit overflow-hidden ${className}`}>
				{/* Animated rotating gradient border */}
				<div className="absolute inset-0 flex items-center justify-center">
					<div className="w-[40px] h-[300px] bg-[#524242] animate-rotate-slow" />
				</div>

				 <div className={`absolute inset-[3px] ${className}`} />

				{/* Content */}
				<Flex className="relative z-10 items-stretch gap-6 px-4 py-2 font-primary font-semibold text-[28px] text-white">
					<span>{label}</span>
					<span className={`p-2 bg-white ${iconColor}`}>{icon}</span>
				</Flex>
			</div>

			<p className={`mt-1 mb-4 w-full h-[2px] ${className}`}></p>
		</div>

	);
};

export default CategoryBadges;
