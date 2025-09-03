import React from 'react';
import { Navbar } from '../navbar';
import { Container, Footer } from '../index';
import Header from '../navbar/secondaryNav/HeaderNav';
import FloatingManu from '../floatingManu';

type LayoutProps = {
	children: React.ReactNode;
	slug?: string;
};

const Layout = ({ children, slug }: LayoutProps) => {

	return (
		<div className='flex flex-col h-screen'>
			<Navbar />
			<nav className='bg-subHeader hidden lg:block'>
				<Container>
					<Header />
				</Container>
			</nav>
			<div className='grow'>{children}</div>
			<FloatingManu />
			<Footer />
		</div>
	);
};

export default Layout;
