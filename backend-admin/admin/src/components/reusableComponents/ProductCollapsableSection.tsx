import React from 'react';
import { ChevronRight } from 'lucide-react';

interface CollapsibleSectionProps {
	title: string;
	isOpen: boolean;
	onToggle: () => void;
	children: React.ReactNode;
}

const ProductCollapsibleSection: React.FC<CollapsibleSectionProps> = ({
	title,
	isOpen,
	onToggle,
	children,
}) => {
	return (
		<div>
			<div
				onClick={onToggle}
				className='flex justify-between items-center py-2 cursor-pointer'
			>
				<span className='text-primaryTextColor text-lg font-medium'>{title}</span>
				<ChevronRight
					size={16}
					className={`text-white bg-black w-4 h-4 rounded-full duration-200 ${
						isOpen && 'rotate-90'
					}`}
				/>
			</div>
			{isOpen && (
				<div className='mt-2 border-2 border-commonBorderColor p-4 md:p-5 rounded-lg'>
					{children}
				</div>
			)}
		</div>
	);
};
export default ProductCollapsibleSection;
