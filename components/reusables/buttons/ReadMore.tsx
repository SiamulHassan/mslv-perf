import Link from 'next/link';
import React from 'react';
import { SecondaryText } from '../Fonts';

const ReadMore = ({ url,children }: any) => {
	return (
		<Link href={`${url}`}>
			<SecondaryText className='border border-primaryText rounded-full px-4 py-2 w-max'>
				{children}
			</SecondaryText>
		</Link>
	);
};

export default ReadMore;
