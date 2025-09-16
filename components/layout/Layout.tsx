import React from 'react';
import { Navbar } from '../navbar';
import { Container, Footer } from '../index';
import Header from '../navbar/secondaryNav/HeaderNav';
import FloatingManu from '../floatingManu';
import { ReduxProvider } from '@/providers/ReduxProviders';
import getAll from '@/lib/ssr/getAll';
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

type LayoutProps = {
	children: React.ReactNode;
	slug?: string;
};

const Layout = async ({ children, slug }: LayoutProps) => {

	const categories = await getAll({ path: 'categories' });

	return (
		<ReduxProvider>
			<ToastContainer />
			<div className='flex flex-col h-screen'>
				<Navbar catData={categories?.doc} />
				<nav className='bg-subHeader hidden lg:block'>
					<Container>
						<Header catData={categories?.doc} />
					</Container>
				</nav>
				<div className='grow'>{children}</div>
				<FloatingManu />
				<Footer />
			</div>
		</ReduxProvider>
	);
};

export default Layout;
