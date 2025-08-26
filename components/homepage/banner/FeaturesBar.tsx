// components/FeaturesBar.tsx
import { featuresData } from '@/app/api/fakeApi/featuredData';
import FeatureItem from './FeatureItem';

export default function FeaturesBar() {
	return (
		<section className='w-full border border-subHeader bg-white'>
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'>
				{featuresData.map(feature => (
					<FeatureItem
						key={feature.id}
						icon={feature.icon}
						title={feature.title}
						description={feature.description}
					/>
				))}
			</div>
		</section>
	);
}
