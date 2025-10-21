import {
	BannerMenu,
	CategoryBadges,
	Container,
	Subscription,
} from '@/components';
import HomePageProducts from '@/components/homepage/HomePageProducts';
import Layout from '@/components/layout/Layout';
import { CgNotes } from 'react-icons/cg';
import TopCategories from '@/components/homepage/top-categories/TopCategories';
import getAll from '@/lib/ssr/getAll';
import { slugify } from '@/lib/slugify';

export default async function Home() {
	const res = await getAll({ path: 'collections' });
	const categories = await getAll({
		path: 'categories',
		// filters: { type: 'parent' },
	});
	const homeBannerData = await getAll({ path: 'home-banners' });
	// console.log('categories', categories);

	return (
		<>
			<Layout>
				<BannerMenu catData={categories?.doc} homeBannerData={homeBannerData} />
				<Container>
					<TopCategories catData={categories?.doc} />
				</Container>
				<Container className='px-[16px] lg:px-12'>
					{res?.map((item: any) => (
						<section key={item.id}>
							<CategoryBadges
								className=''
								// className='bg-newArrivalBtn'
								// iconColor='text-newArrivalBtn'
								label={item.name}
								icon={<CgNotes />}
							/>
							<HomePageProducts
								data={item?.products}
								item={item}
								link={`/collection?collection=${slugify(item?.name)}`}
							/>
						</section>
					))}

					<div className='bg-white mb-section py-8'>
						<Subscription />
					</div>
				</Container>
			</Layout>
		</>
	);
}
