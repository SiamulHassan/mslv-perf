import React from 'react';
import { ShopComponent } from '../shop-page';

const CollectionPage = ({ data }: any) => {
	return (
		<>
			<ShopComponent allProductsData={data?.doc} />
		</>
	);
};

export default CollectionPage;
