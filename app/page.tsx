import { BannerMenu, CategoryBadges, Container } from '@/components';
import HomePageProducts from '@/components/homepage/HomePageProducts';
import Layout from '@/components/layout/Layout';
import Header from '@/components/navbar/secondaryNav/HeaderNav';
import cartData from '@/app/api/fakeApi/cartData';
import Image from 'next/image';
import { CgNotes } from 'react-icons/cg';
import TopCategories from '@/components/homepage/top-categories/TopCategories';

export default function Home() {
	return (
		<>
			<Layout>
				<nav className='bg-subHeader'>
					<Container>
						<Header />
					</Container>
				</nav>
				<BannerMenu />
				<Container>
					<TopCategories />
				</Container>
				<Container className='px-12'>
					{/* new arrival */}
					<CategoryBadges
						className='bg-[#00c896]'
						iconColor='text-[#00c896]'
						label={'New Arrivals'}
						icon={<CgNotes />}
					/>
					<HomePageProducts data={cartData['New Arrivals']} />

					{/* upcoming stock */}
					<CategoryBadges
						className='bg-[#6a5acd]'
						iconColor='text-[#6a5acd]'
						label={'Coming Soon'}
						icon={<CgNotes />}
					/>
					<HomePageProducts data={cartData['Upcoming Stock']} />

					{/* best seller */}
					<CategoryBadges
						className='bg-[#ffa41b]'
						iconColor='text-[#ffa41b]'
						label={'Best Sellers'}
						icon={<CgNotes />}
					/>
					<HomePageProducts data={cartData['Best Sellers']} />

					{/* trending now */}
					<CategoryBadges
						className='bg-[#ff8540]'
						iconColor='text-[#ff8540]'
						label={'Trending Now'}
						icon={<CgNotes />}
					/>
					<HomePageProducts data={cartData['Trending Now']} />

					{/* special offers */}
					<CategoryBadges
						className='bg-[#ff6b6b]'
						iconColor='text-[#ff6b6b]'
						label={'Special Offers'}
						icon={<CgNotes />}
					/>
					<HomePageProducts data={cartData['Special Offers']} />

					{/* top rated */}
					<CategoryBadges
						className='bg-[#00a38c]'
						iconColor='text-[#00a38c]'
						label={'Top Rated'}
						icon={<CgNotes />}
					/>
					<HomePageProducts data={cartData['Top Rated']} />
				</Container>
			</Layout>
		</>
	);
}
