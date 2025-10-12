import { ProductForm } from '@/lib/types/productTypes';
import { useState, useEffect } from 'react';

const initialProductForm: ProductForm = {
	name: '',
	description: '',
	costPrice: 0,
	regularPrice: 0,
	sellPrice: 0,
	images: [],
	categoryId: '',
	isFeatured: false,
	allowStock: true,
	status: 'draft',
	weight: '',
	length: '',
	width: '',
	height: '',
	tags: [],
	allTags: '',
	productCode: '',
	producStock: 0,
	gender: '',
	size: [],
	color: [],
	coupons: '',
	discount: 0,
	startDate: '',
	endDate: '',
	sizeChart: {},
};

export const useProductForm = (productData?: any) => {
	const [productForm, setProductForm] =
		useState<ProductForm>(initialProductForm);
	console.log('product data in effect', productData);
	useEffect(() => {
		if (productData) {
			const product = productData;
			console.log('product data', product);
			setProductForm({
				name: product.name || '',
				description: product.description || '',
				costPrice: product.costPrice || 0,
				regularPrice: product.regularPrice || 0,
				sellPrice: product.sellPrice || 0,
				images: product.images || [],
				size: product.size || [],
				color: product.color || [],
				categoryId: product.categoryId || '',
				subCategoryId: product.subCategoryId || '',
				isFeatured: product.isFeatured || false,
				// coupons: product.coupons || '',
				// discount: product.discount || 0,
				// startDate: product.startDate
				// 	? new Date(product.startDate).toISOString().split('T')[0]
				// 	: '',
				// endDate: product.endDate
				// 	? new Date(product.endDate).toISOString().split('T')[0]
				// 	: '',
				productCode: product.productCode || '',
				producStock: product?.producStock || 0,
				gender: product.gender || '',
				weight: product.weight || 0,
				length: product.length || '',
				width: product.width || '',
				height: product.height || '',
				tags: product.tags || [],
				shippingClass: product.shippingClass || '',
				allowStock: product.allowStock ?? true,
				lowStockAlert: product.lowStockAlert || 0,
				sizeChart: product.sizeChart || {},
				status: product.status || 'draft',
				allTags: '',
			});
		}
	}, [productData]);

	const resetForm = () => {
		setProductForm(initialProductForm);
	};

	return { productForm, setProductForm, resetForm };
};
