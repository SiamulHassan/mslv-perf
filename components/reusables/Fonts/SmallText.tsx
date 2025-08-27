import { cn } from '@/lib/utils';
import React from 'react';

const SmallText = ({ children, className }: any) => {
	return (
		<p
			className={cn(
				`font-primary text-[12px] text-categroyMenu font-light tracking-wide ${className}`
			)}
		>
			{children}
		</p>
	);
};

export default SmallText;
