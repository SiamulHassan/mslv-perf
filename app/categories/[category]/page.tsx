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
import { getIdFromSlug } from '@/lib/utils';

// const data = [...cartData['New Arrivals'], ...cartData['Upcoming Stock']];
const page = async ({ params }: any) => {
	const { category, 'sub-category': subCategory } = params;
	const { slug, id } = getIdFromSlug(category);
	const categoryData = await getAll({ path: 'products', categoryId: id });
	const filter = { categoryId: id };
	return (
		<Layout>
			<Container>
				<ShopComponent allProductsData={categoryData?.doc} filters={filter} />
			</Container>
		</Layout>
	);
};

export default page;
