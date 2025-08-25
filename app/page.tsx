import { BannerMenu, Container } from '@/components';
import Layout from '@/components/layout/Layout';
import Header from '@/components/navbar/secondaryNav/HeaderNav';
import Image from 'next/image';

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
			</Layout>
		</>
	);
}
