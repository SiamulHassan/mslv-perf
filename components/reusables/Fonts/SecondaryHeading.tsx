import { cn } from '@/lib/utils';
import React from 'react';

const SecondaryHeading = ({ children, className }: any) => {
	return (
		<h2
			className={cn(
				`font-primary text-[20px] text-categroyMenu font-semibold ${className}`
			)}
		>
			{children}
		</h2>
	);
};

export default SecondaryHeading;
