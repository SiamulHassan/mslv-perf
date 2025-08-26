import React from 'react';
import { Navbar } from '../navbar';
import { Container, Footer } from '../index';
import Header from '../navbar/secondaryNav/HeaderNav';
type LayoutProps = {
	children: React.ReactNode;
	slug?: string;
};
const Layout = ({ children, slug }: LayoutProps) => {
	return (
		<div className='flex flex-col min-h-screen'>
			<Navbar />
			<nav className='bg-subHeader'>
				<Container>
					<Header />
				</Container>
			</nav>
			<div className='grow'>{children}</div>
			<Footer />
		</div>
	);
};

export default Layout;
