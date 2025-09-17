// import CategoryIdPage from '@/components/categoryId/CategoryIdPage';
import getAll from '@/lib/ssr/getAll';
{
	/* <CategoryIdPage /> */
}
const page = async ({ params }: any) => {
	const paramsVal = await params;
	const id = paramsVal.slug.split('_').pop();
	// console.log('paramsVal', paramsVal);
	console.log('paramsVal id:::', id);
	const categoryData = await getAll({
		path: `products`,
		categoryId: id,
	});
	console.log('cate prod data', categoryData);
	return (
		<>
			<p>Page under development</p>
		</>
	);
};

export default page;
