import { cn } from '@/lib/utils';
import React from 'react';

const PrimaryHeading = ({ children, className }: any) => {
	return (
		<h2
			className={cn(
				`font-primary text-[28px] text-categroyMenu font-medium ${className}`
			)}
		>
			{children}
		</h2>
	);
};

export default PrimaryHeading;
