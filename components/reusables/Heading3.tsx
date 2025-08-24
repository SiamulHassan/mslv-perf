import { cn } from '@/lib/utils';
import React from 'react';

const Heading3 = ({ children, className }: any) => {
	return (
		<p
			className={cn(
				`font-primary text-base text-white font-semibold ${className}`
			)}
		>
			{children}
		</p>
	);
};

export default Heading3;
