'use client';
import ProductCartTop from './ProductCartTop';
import ProductCartInfos from './ProductCartInfos';
import ProductPageRelated from './ProductPageRelated';
import { useGetProductBySlugQuery } from '@/store/services/commonApi';
import { useEffect } from 'react';

type Props = {
	slug: string;
	productMetaData: any;
};

const SingleProduct = ({ slug, productMetaData }: Props) => {
	// ✅ Run query normally — RTK will reuse cached data and update silently
	const { data: liveData, isFetching } = useGetProductBySlugQuery(slug);

	// ✅ Prefer SSR data until RTK finishes revalidating
	const data = liveData ?? productMetaData;

	return (
		<div>
			<ProductCartTop data={data} />
			<ProductCartInfos data={data} />
			<ProductPageRelated id={data?.id} />

			{isFetching && (
				<p className='text-center text-xs text-gray-400 mt-2'>
					Updating latest product info…
				</p>
			)}
		</div>
	);
};

// import ProductCartTop from './ProductCartTop';
// import ProductCartInfos from './ProductCartInfos';
// import ProductPageRelated from './ProductPageRelated';

// type SingleProductProps = {
// 	data: any;
// };

// const SingleProduct = ({ data }: SingleProductProps) => {
// 	return (
// 		<div>
// 			<ProductCartTop data={data} />
// 			<ProductCartInfos data={data} />
// 			<ProductPageRelated id={data?.id} />
// 		</div>
// 	);
// };

export default SingleProduct;
