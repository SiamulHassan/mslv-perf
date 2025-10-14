'use client';

import dynamic from 'next/dynamic';

const CustomEditor = dynamic(
	() => import('../reusableComponents/CustomEditor'),
	{
		ssr: false,
	}
);

type Props = {
	productForm: {
		description: string;
	};
	setProductForm: React.Dispatch<React.SetStateAction<any>>;
};

const ProductDescription = ({ productForm, setProductForm }: Props) => {
	return (
		<div className='editor-wrapper'>
			<CustomEditor
				value={productForm.description}
				onChange={(value: string) =>
					setProductForm((prev: any) => ({ ...prev, description: value }))
				}
				placeholder='Start writing your content here...'
			/>
		</div>
	);
};

export default ProductDescription;
