import { cn } from '@/lib/utils';
import React from 'react';

const SecondaryText = ({ children, className }: any) => {
	return (
		<p
			className={cn(
				`font-primary text-[14px] text-categroyMenu font-normal ${className}`
			)}
		>
			{children}
		</p>
	);
};

export default SecondaryText;
