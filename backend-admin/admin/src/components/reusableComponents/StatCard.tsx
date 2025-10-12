'use client';

import { FC, ReactNode, MouseEventHandler } from 'react';

type StatCardProps = {
	title: string;
	value?: string | number;
	sub?: string;
	icon: ReactNode;
	iconBg: string;
	topRight?: string | ReactNode; // allow both string and JSX
	isButton?: boolean;
	onClick?: MouseEventHandler<HTMLButtonElement>;
};

const StatCard: FC<StatCardProps> = ({
	title,
	value,
	sub,
	icon,
	iconBg,
	topRight,
	isButton,
	onClick,
}) => {
	// Decide how to render topRight
	const renderTopRight = () => {
		if (!topRight) return null;

		if (typeof topRight === 'string') {
			return (
				<span
					className={`text-base  font-medium ${topRight.startsWith('-') ? 'text-cancelColor' : 'text-cancelColor'
						}`}
				>
					{topRight}
				</span>
			);
		}

		// If it's a ReactNode (e.g. JSX), render directly
		return <>{topRight}</>;
	};

	return (
		<div className='bg-box rounded-xl shadow-md p-4 md:p-5 flex flex-row items-start justify-between gap-2 w-full'>
			{/* Left Side */}
			<div className={`p-2 sm:p-3 rounded-lg ${iconBg}`}>{icon}</div>

			<div className='flex justify-between flex-col gap-2  w-full'>
				<div className='flex flex-col gap-4'>
						<p className='text-lg sm:text-xl md:text-2xl  text-primaryTextColor font-bold'>
							{value ?? "N/A"}
						</p>
					{/* {value && (
					)} */}
				</div>

				{isButton ? (
					<button
						onClick={onClick}
						className='text-xs sm:text-sm md:text-base font-semibold text-primaryTextColor border-2 border-commonBorderColor bg-[#ecf1fb] rounded-3xl px-3 sm:px-4 py-1 sm:py-1.5 w-fit'
					>
						{title}
					</button>
				) : (
					<h3 className='text-sm sm:text-base md:text-based font-medium text-primaryTextColor'>
						{title}
					</h3>
				)}
			</div>

			{/* Right Side */}
			<div className='flex flex-col items-end justify-between gap-10 sm:pl-6 '>
				{renderTopRight()}
			</div>
		</div>
	);
};

export default StatCard;
