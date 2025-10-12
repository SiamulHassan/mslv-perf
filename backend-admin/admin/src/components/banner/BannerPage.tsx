'use client';
import { useBannerImageUpload } from '@/hooks/useBannerImgUpload';
import React, { useEffect, useState } from 'react';
import BannerImageUpload from './BannerImageUpload';
import { AdminGuard, InventoryCategoryTable } from '../reusableComponents';
import { PageLayout } from '../layout';
import { usePostMutation } from '@/app/store/services/commonApi';

const BannerPage = () => {
	//
	// Form state
	const [bannerFrom, setBannerForm] = useState({
		link: '',
		images: [],
	});
	const [trigger, result] = usePostMutation();
	const [selectedImageIndex, setSelectedImageIndex] = useState(0);
	const { isUploading, handleImageUpload, removeImage } =
		useBannerImageUpload(bannerFrom, setBannerForm, setSelectedImageIndex);

	const handleCreateBanner = async (e: any) => {
		e.preventDefault();
		try {
			trigger({
				path: 'banners',
				body: { ...bannerFrom },
			});
			// const response = await createProductFromAdmin(productForm).unwrap();
			// console.log(response);
		} catch (error) {
			console.log(error);
		}
	};

	//
	// useEffect(() => {
	// 	if (bannerData) {
	// 		const product = bannerData;
	// 		setBannerForm({
	// 			link: banner.link || '',
	// 			images: product.images || [],
	// 		});
	// 	}
	// }, [bannerData]);


	const inventory = [
		{
			id: '#1002',
			category: 'Mens',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1004',
			category: 'Womens',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1007',
			category: 'Kids',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1009',
			category: 'Family',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1011',
			category: 'Eid',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1013',
			category: 'Festivals',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1015',
			category: 'Sports',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1018',
			category: 'Lingerie',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1019',
			category: 'Wedding',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
		{
			id: '#1020',
			category: 'Home Textile',
			subCategory: 'Customer',
			qty: 100,
			price: '৳ 9999',
			date: '20-05-25',
		},
	];
	return (
		<AdminGuard>
			<PageLayout>
				<InventoryCategoryTable items={inventory} category={false} />
			</PageLayout>
		</AdminGuard>
	);
};

export default BannerPage;
