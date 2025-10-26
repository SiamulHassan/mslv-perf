import React from 'react';
import Flex from './Flex';

type CategoryBadgeProps = {
	label: string;
	icon?: React.ReactNode;
	className?: string;
};

// 🎨 10 fixed background + icon color pairs (you can customize)
const colorPairs = [
	{ bg: 'bg-[#E63946]', icon: 'text-[#E63946]' }, // red
	{ bg: 'bg-[#F1A208]', icon: 'text-[#F1A208]' }, // orange
	{ bg: 'bg-[#2A9D8F]', icon: 'text-[#2A9D8F]' }, // teal
	{ bg: 'bg-[#457B9D]', icon: 'text-[#457B9D]' }, // blue
	{ bg: 'bg-[#1D3557]', icon: 'text-[#1D3557]' }, // navy
	{ bg: 'bg-[#8D99AE]', icon: 'text-[#8D99AE]' }, // gray-blue
	{ bg: 'bg-[#9B5DE5]', icon: 'text-[#9B5DE5]' }, // purple
	{ bg: 'bg-[#F15BB5]', icon: 'text-[#F15BB5]' }, // pink
	{ bg: 'bg-[#00BBF9]', icon: 'text-[#00BBF9]' }, // sky blue
	{ bg: 'bg-[#00F5D4]', icon: 'text-[#00F5D4]' }, // aqua
];

// 🔢 Simple deterministic hash → returns index 0–9
const getColorIndex = (str: string) => {
	let hash = 0;
	for (let i = 0; i < str.length; i++) {
		hash = str.charCodeAt(i) + ((hash << 5) - hash);
	}
	return Math.abs(hash) % colorPairs.length;
};

const CategoryBadges = ({ label, icon, className }: CategoryBadgeProps) => {
	const colorIndex = getColorIndex(label);
	const { bg, icon: iconColor } = colorPairs[colorIndex];

	return (
		<>
			<div className={`relative w-fit overflow-hidden ${bg} ${className}`}>
				{/* border animated */}
				<div className='absolute inset-0 p-[2px] bg-[length:200%_200%]'>
					<div className={`w-full h-full ${bg}`} />
				</div>

				<Flex className='relative z-10 items-stretch gap-6 px-4 py-2 font-primary capitalize font-semibold text-[28px] text-white'>
					<span>{label}</span>
					<span className={`p-2 bg-white ${iconColor}`}>{icon}</span>
				</Flex>
			</div>

			<p className={`mt-1 mb-4 w-full h-[2px] ${iconColor}`}></p>
		</>
	);
};

export default CategoryBadges;

// import React from 'react';
// import Flex from './Flex';

// type categoryBadgeProps = {
// 	label: string;
// 	icon: React.ReactNode;
// 	className?: string;
// 	iconColor?: string;
// };

// const CategoryBadges = ({
// 	label,
// 	icon,
// 	className,
// 	iconColor,
// }: categoryBadgeProps) => {
// 	return (
// 		<>
// 			<div className={`relative w-fit overflow-hidden ${className}`}>
// 				{/* border animated  animate-gradient */}
// 				<div className='absolute inset-0 p-[2px] bg-[length:200%_200%]'>
// 					<div className={`w-full h-full ${className}`} />
// 				</div>

// 				<Flex className='relative z-10 items-stretch gap-6 px-4 py-2 font-primary capitalize font-semibold text-[28px] text-white'>
// 					<span>{label}</span>
// 					<span className={`p-2 bg-white ${iconColor}`}>{icon}</span>
// 				</Flex>
// 			</div>
// 			{/* border */}
// 			<p className={`mt-1 mb-4 w-full h-[2px] ${className}`}></p>
// 		</>
// 	);
// };

// export default CategoryBadges;
