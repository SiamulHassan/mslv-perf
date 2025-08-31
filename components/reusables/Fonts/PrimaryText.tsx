import { cn } from '@/lib/utils';
import React from 'react';

const PrimaryText = ({ children, className }: any) => {
	return (
		<p
			className={cn(
				`font-primary text-[14px] lg:text-base text-categroyMenu font-normal tracking-wide ${className}`
			)}
		>
			{children}
		</p>
	);
};

export default PrimaryText;
