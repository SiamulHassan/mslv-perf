import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import React from 'react';
import getAll from '@/lib/ssr/getAll';
import { ShopComponent } from '@/components/shop-page';

const ShopPage = async () => {
	const allProductsData = await getAll({ path: 'products' });
	// console.log('products:::', allProductsData);
	// pul
	return (
		<Layout>
			<Container>
				<ShopComponent allProductsData={allProductsData.doc} />
			</Container>
		</Layout>
	);
};

export default ShopPage;
