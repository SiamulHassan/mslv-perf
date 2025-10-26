import CategoryIdPage from '@/components/categoryId/CategoryIdPage';
import Layout from '@/components/layout/Layout';
import getAll from '@/lib/ssr/getAll';

const page = async ({ params }: any) => {
	const paramsVal = await params;
	const id = paramsVal.slug.split('_').pop();
	const productsData = await getAll({
		path: `products`,
		categoryId: id,
	});
	return (
		<Layout>
			<CategoryIdPage allProductsData={productsData?.doc} />
		</Layout>
	);
};

export default page;
