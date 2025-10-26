import { Container, ShopComponent } from '@/components';
import Layout from '@/components/layout/Layout';
import getAll from '@/lib/ssr/getAll';
import { getIdFromSlug } from '@/lib/utils';

const page = async ({ params }: any) => {
	const { category, 'sub-category': subCategory } = params;
	const { slug, id } = getIdFromSlug(subCategory);
	const subCategoryData = await getAll({ path: 'products', subCategoryId: id });
	const filter = {
		subCategoryId: id,
	};
	return (
		<Layout>
			<Container>
				<ShopComponent
					allProductsData={subCategoryData?.doc}
					filters={filter}
				/>
			</Container>
		</Layout>
	);
};

export default page;
