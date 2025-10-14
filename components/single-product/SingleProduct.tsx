import ProductCartTop from './ProductCartTop';
import ProductCartInfos from './ProductCartInfos';
import ProductPageRelated from './ProductPageRelated';

type SingleProductProps = {
	data: any;
};

const SingleProduct = ({ data }: SingleProductProps) => {
	return (
		<div>
			<ProductCartTop data={data} />
			<ProductCartInfos data={data} />
			<ProductPageRelated id={data?.id} />
		</div>
	);
};

export default SingleProduct;
