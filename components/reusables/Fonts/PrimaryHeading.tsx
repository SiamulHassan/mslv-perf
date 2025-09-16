import { cn } from '@/lib/utils';
import React from 'react';

const PrimaryHeading = ({ children, className }: any) => {
	return (
		<div
			className={cn(
				`font-primary text-[28px] text-categroyMenu font-medium ${className}`
			)}
		>
			{children}
		</div>
	);
};

export default PrimaryHeading;
