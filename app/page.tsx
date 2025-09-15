import {
	BannerMenu,
	CategoryBadges,
	Container,
	Subscription,
} from '@/components';
import HomePageProducts from '@/components/homepage/HomePageProducts';
import Layout from '@/components/layout/Layout';
import cartData from '@/app/api/fakeApi/cartData';
import { CgNotes } from 'react-icons/cg';
import TopCategories from '@/components/homepage/top-categories/TopCategories';
import getAll from '@/lib/ssr/getAll';

export default async function Home() {
	const categoryData = await getAll({ path: 'categories' });
	return (
		<>
			<Layout>
				<BannerMenu categoryData={categoryData?.doc} />
				<Container>
					<TopCategories />
				</Container>
				<Container className='px-[16px] lg:px-12'>
					{/* new arrival */}
					<CategoryBadges
						className='bg-newArrivalBtn'
						iconColor='text-newArrivalBtn'
						label={'New Arrivals'}
						icon={<CgNotes />}
					/>
					<HomePageProducts
						data={cartData['New Arrivals']}
						link='/category/new-arrivals'
					/>

					{/* upcoming stock */}
					<CategoryBadges
						className='bg-[#a59af0]'
						iconColor='text-[#6a5acd]'
						label={'Coming Soon'}
						icon={<CgNotes />}
					/>
					<HomePageProducts
						data={cartData['Upcoming Stock']}
						link='/category/coming-soon'
					/>

					{/* best seller */}
					<CategoryBadges
						className='bg-[#ffa41b]'
						iconColor='text-[#ffa41b]'
						label={'Best Sellers'}
						icon={<CgNotes />}
					/>
					<HomePageProducts
						data={cartData['Best Sellers']}
						link='/category/best-sellers'
					/>

					{/* trending now */}
					<CategoryBadges
						className='bg-[#ff8540]'
						iconColor='text-[#ff8540]'
						label={'Trending Now'}
						icon={<CgNotes />}
					/>
					<HomePageProducts
						data={cartData['Trending Now']}
						link='trending-now'
					/>

					{/* special offers */}
					<CategoryBadges
						className='bg-[#ff6b6b]'
						iconColor='text-[#ff6b6b]'
						label={'Special Offers'}
						icon={<CgNotes />}
					/>
					<HomePageProducts
						data={cartData['Special Offers']}
						link='special-offers'
					/>

					{/* top rated */}
					<CategoryBadges
						className='bg-[#00a38c]'
						iconColor='text-[#00a38c]'
						label={'Top Rated'}
						icon={<CgNotes />}
					/>
					<HomePageProducts data={cartData['Top Rated']} link='top-rated' />
					<div className='bg-white mb-section py-8'>
						<Subscription />
					</div>
				</Container>
			</Layout>
		</>
	);
}
