import { topCategoriesData } from '@/app/api/fakeApi/topCategoryData';
import TopCatCard from './TopCatCard';

const TopCategories = () => {
	return (
		<section className='py-12'>
			<div className=''>
				{/* Title */}
				<h2 className='text-[28px] font-semibold mb-2'>Top Categories</h2>
				<hr className='border-subHeader mb-6' />

				{/* Categories grid */}
				<div className='grid grid-cols-[repeat(auto-fit,minmax(96px,1fr))] gap-x-6 gap-y-10'>
					{topCategoriesData?.map((cat: any) => (
						<TopCatCard key={cat.id} category={cat} />
					))}
				</div>
			</div>
		</section>
	);
};

export default TopCategories;
