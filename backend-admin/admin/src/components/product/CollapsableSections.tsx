import React from 'react';
import {
	AllCategorySection,
	Measurment,
	ProductCollapsibleSection,
	ProductDetailsSection,
	ProductSkuSection,
	SizeSection,
} from '@/components';
import { ProductForm } from '@/lib/types/productTypes';
// synced
interface CollapsibleSectionsProps {
	productForm: ProductForm;
	setProductForm: React.Dispatch<React.SetStateAction<ProductForm>>;
	openSections: Record<string, boolean>;
	toggleSection: (section: string) => void;
	location?: 'left' | 'right';
	id?: any;
}

const CollapsibleSections: React.FC<CollapsibleSectionsProps> = ({
	id,
	productForm,
	setProductForm,
	openSections,
	toggleSection,
	location = 'left',
}) => {
	const leftSections = [
		{
			key: 'productDetails',
			title: 'Product Details',
			component: (
				<ProductDetailsSection
					productForm={productForm}
					setProductForm={setProductForm}
				/>
			),
		},
		{
			key: 'size',
			title: 'Size',
			component: (
				<SizeSection
					productForm={productForm}
					setProductForm={setProductForm}
				/>
			),
		},
		// temp comment
		// {
		// 	key: 'offers',
		// 	title: 'Offers',
		// 	component: (
		// 		<OffersSection
		// 			productForm={productForm}
		// 			setProductForm={setProductForm}
		// 		/>
		// 	),
		// },
	];

	const rightSections = [
		{
			key: 'allCategory',
			title: 'All Category',
			component: (
				<AllCategorySection
					id={id}
					productForm={productForm}
					setProductForm={setProductForm}
				/>
			),
		},
		{
			key: 'productSku',
			title: 'Product SKU',
			component: (
				<ProductSkuSection
					productForm={productForm}
					setProductForm={setProductForm}
				/>
			),
		},
		{
			key: 'measurements',
			title: 'Measurements',
			component: (
				<Measurment productForm={productForm} setProductForm={setProductForm} />
			),
		},
	];

	const sections = location === 'left' ? leftSections : rightSections;

	return (
		<div className='flex flex-col gap-3 mt-4 flex-1'>
			{sections.map(({ key, title, component }) => (
				<ProductCollapsibleSection
					key={key}
					title={title}
					isOpen={openSections[key]}
					onToggle={() => toggleSection(key)}
				>
					{component}
				</ProductCollapsibleSection>
			))}
		</div>
	);
};

export default CollapsibleSections;
