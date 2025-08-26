// components/FeatureItem.tsx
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
		<div className='flex items-start gap-3 px-4 py-6 border-r last:border-r-0 border-subHeader'>
			<Icon className='text-3xl text-stickyHeader' />
			<div>
				<h4 className='text-sm font-bold'>{title}</h4>
				<p className='text-xs text-gray-500'>{description}</p>
			</div>
		</div>
	);
}
