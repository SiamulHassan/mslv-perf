import React from 'react';
import { Navbar } from '../navbar';
import { Footer } from '../index';
type LayoutProps = {
	children: React.ReactNode;
	slug?: string;
};
const Layout = ({ children, slug }: LayoutProps) => {
	return (
		<div className='flex flex-col min-h-screen'>
			<Navbar />
			<div className='grow'>{children}</div>
			<Footer />
		</div>
	);
};

export default Layout;
