import { cn } from '@/lib/utils';
import React from 'react';

const LargeText = ({ children, className }: any) => {
	return (
		<p
			className={cn(
				`font-primary text-[18px] lg:text-[24px] text-categroyMenu font-normal tracking-wide ${className}`
			)}
		>
			{children}
		</p>
	);
};

export default LargeText;
