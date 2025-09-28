import { cn } from '@/lib/utils';
import React from 'react';

const PrimaryText = ({ children, className }: any) => {
	return (
		<div
			className={cn(
				`font-primary text-[14px] lg:text-base text-categroyMenu font-normal tracking-wide ${className}`
			)}
		>
			{children}
		</div>
	);
};

export default PrimaryText;
