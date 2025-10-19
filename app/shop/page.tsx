import { Container } from '@/components';
import Layout from '@/components/layout/Layout';

import getAll from '@/lib/ssr/getAll';
import { ShopComponent } from '@/components/shop-page';

const ShopPage = async () => {
	const allProductsData = await getAll({ path: 'products', limit: 25 });
	// console.log('products:::', allProductsData);
	// pul
	return (
		<Layout>
			<Container>
				<ShopComponent allProductsData={allProductsData?.doc} />
			</Container>
		</Layout>
	);
};

export default ShopPage;
