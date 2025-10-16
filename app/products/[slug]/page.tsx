import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import SingleProduct from '@/components/single-product/SingleProduct';
import { getAProduct } from '@/lib/ssr/getProduct';
import { Metadata, ResolvingMetadata } from 'next';

export async function generateMetadata(
	{ params }: any,
	parent: ResolvingMetadata
): Promise<Metadata> {
	const productId = params.slug;

	const productData = await getAProduct(productId);
	// console.log('seo product data:', productData);
	const metaData = productData?.meta;
	const previousImages = (await parent).openGraph?.images || [];

	const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

	return {
		title: metaData?.title || productData?.name,
		description: metaData?.description || productData?.description,
		// images: [productData?.images: projectData?.image ? [projectData.image] : ['/seo-image.jpg'],, ...previousImages],

		openGraph: {
			title: metaData?.title || productData?.name,
			description: metaData?.description || productData?.description,
			images: [productData?.images[0], ...previousImages],
			type: 'website',
			locale: 'en_US',
			url: `${BASE_URL}/product/${productId}`,
			siteName: `My Store`, // better to use a brand name than the raw URL
		},
	};
}
export default async function SingleProductPage({ params }: any) {
	const { slug } = params;
	const productMetaData = await getAProduct(slug);

	return (
		<Layout>
			<Container className='pt-10 mb-section'>
				{/* ✅ Pass SSR data to client */}
				<SingleProduct slug={slug} productMetaData={productMetaData} />
			</Container>
		</Layout>
	);
}
// const SingleProductPage = async ({ params }: any) => {
// 	const { slug } = params;
// 	// const productMetaData = await getAProduct(slug);
// 	return (
// 		<Layout>
// 			<Container className='pt-10 mb-section'>
// 				<SingleProduct slug={slug} />
// 			</Container>
// 		</Layout>
// 	);
// };

// export default SingleProductPage;
