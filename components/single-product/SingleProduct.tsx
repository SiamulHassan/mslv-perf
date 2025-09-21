import ProductCartTop from './ProductCartTop';
import ProductCartInfos from './ProductCartInfos';
import ProductPageRelated from './ProductPageRelated';

type SingleProductProps = {
	data: any;
}

const SingleProduct = ({ data }: SingleProductProps) => {

	console.log('data ;;;;;;;', data)
	return (
		<div>
			<ProductCartTop data={data} />
			<ProductCartInfos data={data} />
			<ProductPageRelated />
		</div>
	);
};

export default SingleProduct;
