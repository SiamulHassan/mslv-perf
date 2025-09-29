import cartData from '@/app/api/fakeApi/cartData';
import {
	Container,
	FilterMobile,
	GetSlug,
	ShopComponent,
	ShopPageSidebar,
	ShopProductCard,
} from '@/components';
import Layout from '@/components/layout/Layout';
import getAll from '@/lib/ssr/getAll';
import { getById } from '@/lib/ssr/getById';
import { getIdFromSlug } from '@/lib/utils';

// const data = [...cartData['New Arrivals'], ...cartData['Upcoming Stock']];
const page = async ({ params }: any) => {
	const { category, 'sub-category': subCategory } = params;
	const { slug, id } = getIdFromSlug(subCategory);
	const subCategoryData = await getAll({ path: 'products', subCategoryId: id });
	// console.log('subcate  product', subCategoryData);
	const filter = {
		subCategoryId: id,
	};
	return (
		<Layout>
			<Container>
				<ShopComponent allProductsData={subCategoryData?.doc} filters={filter} />
			</Container>
		</Layout>
	);
};

export default page;
