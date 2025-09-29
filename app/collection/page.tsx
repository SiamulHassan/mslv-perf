import { Container } from '@/components';
import { CollectionPage } from '@/components/collection';
import Layout from '@/components/layout/Layout';
import getAll from '@/lib/ssr/getAll';

const page = async ({ searchParams }: any) => {
	const collectionName = await searchParams?.collection;
	const rowValue = collectionName.split('-').join(' ');
	const collectionProductData = await getAll({
		path: 'products',
		filters: { collectionName: rowValue },
	});
	return (
		<Layout>
			<Container>
				<CollectionPage data={collectionProductData} />
			</Container>
		</Layout>
	);
};

export default page;
