'use client';

import { FC, ReactNode, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface CollapsibleSectionProps {
	title: string;
	children: ReactNode;
}

const CollapsibleSection: FC<CollapsibleSectionProps> = ({
	title,
	children,
}) => {
	const [open, setOpen] = useState(true);

	return (
		<div className='bg-box shadow rounded-xl border border-commonBorderColor'>
			{/* Header */}
			<div
				onClick={() => setOpen(!open)}
				className='flex justify-between items-center cursor-pointer px-4 py-3 border-b'
			>
				<h3 className='text-base font-medium text-primaryTextColor'>{title}</h3>
				{open ? (
					<ChevronDown size={18} className='text-gray-600' />
				) : (
					<ChevronRight size={18} className='text-gray-600' />
				)}
			</div>

			{/* Content */}
			{open && <div className='p-4'>{children}</div>}
		</div>
	);
};

export default CollapsibleSection;
