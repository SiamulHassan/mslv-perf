'use client';
import { FC, MouseEventHandler } from 'react';

type CustomerCardProps = {
	title: string;
	value: string;
	bgColor: string;
	textColor: string;
	valueColor: string;
	borderColor: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
};

const CustomerCard: FC<CustomerCardProps> = ({
	title,
	value,
	bgColor,
	textColor,
	valueColor,
	borderColor,
}) => {
	return (
		<div
			className={`bg-box p-4 rounded-xl shadow-md 
        md:p-5 md:rounded-2xl 
        lg:p-6 `}
		>
			{/* Title and Value in flex row */}
			<div className='flex flex-row items-center justify-between gap-4'>
				{/* Title */}
				<p
					className={`text-sm font-medium ${textColor} md:text-base lg:text-lg`}
				>
					{title}
				</p>

				{/* Value box with border */}
				<div
					className={`inline-block px-2 w-24 py-1.5 rounded-4xl text-sm font-semibold
            ${bgColor} ${valueColor} border ${borderColor}
            md:px-2 md:py-2 md:text-base
            lg:text-base flex items-center justify-center text-center`}
				>
					{value}
				</div>
			</div>
		</div>
	);
};

export default function CustomerCardSection() {
	const cards = [
		{
			title: 'Total Order',
			value: '100',
			bgColor: 'bg-[#ecf1fb]',
			textColor: 'text-gray-700',
			valueColor: 'text-black',
			borderColor: 'border-[#dde9f8]',
		},
		{
			title: 'Total Received',
			value: '90',
			bgColor: 'bg-[#e4f0da]',
			textColor: 'text-gray-700',
			valueColor: 'text-black',
			borderColor: 'border-[#d7e8c7]',
		},
		{
			title: 'Total Cancelled',
			value: '1',
			bgColor: 'bg-[#f8f3ec]',
			textColor: 'text-gray-700',
			valueColor: 'text-black',
			borderColor: 'border-[#f8d4b5]',
		},
		{
			title: 'Total Amount',
			value: '৳ 50,000',
			bgColor: 'bg-[#fce1d9]',
			textColor: 'text-gray-700',
			valueColor: 'text-black',
			borderColor: 'border-[#f6b2a3]',
		},
	];

	return (
		<div className='w-full mx-auto'>
			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
				{cards.map((card, i) => (
					<CustomerCard
						key={i}
						title={card?.title}
						value={card?.value}
						bgColor={card?.bgColor}
						textColor={card?.textColor}
						valueColor={card?.valueColor}
						borderColor={card?.borderColor}
					/>
				))}
			</div>
		</div>
	);
}
