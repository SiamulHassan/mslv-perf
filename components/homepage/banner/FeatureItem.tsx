// components/FeatureItem.tsx
import { SecondaryText } from '@/components/reusables';
import { IconType } from 'react-icons';

interface FeatureItemProps {
	icon: IconType;
	title: string;
	description: string;
}

export default function FeatureItem({
	icon: Icon,
	title,
	description,
}: FeatureItemProps) {
	return (
		<div className='border-b lg:border-b-0 md:nth-3:border-b-0 md:nth-4:border-b-0 flex items-start gap-3 px-2 xl:px-4 py-6 lg:border-r last:border-r-0 border-subHeader'>
			<Icon className='text-3xl text-stickyHeader' />
			<div>
				<SecondaryText className='text-xs xl:text-sm font-semibold'>
					{title}
				</SecondaryText>
				<SecondaryText className='text-xs text-textGray'>
					{description}
				</SecondaryText>
			</div>
		</div>
	);
}
