import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import WishListComponent from '@/components/wish-list/WishListComponent';
import React from 'react';

const page = () => {
	return (
		<Layout>
			<Container>
				<p>whislist</p>
				{/* <WishListComponent /> */}
			</Container>
		</Layout>
	);
};

export default page;
