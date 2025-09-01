import React from 'react';

type Props = {
	secondaryHead: string;
	className?: string;
	border?: boolean;
};

const SecondaryHead = ({ secondaryHead, className, border }: Props) => {
	return (
		<h4
			className={`text-2xl md:text-4xl font-bold text-center pb-4 ${
				border && 'border-b-2 border-[#ededed]'
			} ${className}`}
		>
			{secondaryHead}
		</h4>
	);
};

export default SecondaryHead;
