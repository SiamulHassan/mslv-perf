'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MdArrowBackIosNew } from 'react-icons/md';
import {
	useAddProductsMutation,
	useGetByIdQuery,
	useUpdateProductsMutation,
} from '@/app/store/services/commonApi';
import { useProductForm } from '@/hooks/useProductForm';
import { useImageUpload } from '@/hooks/useImageUpload';
import {
	ProductNameSection,
	CollapsibleSections,
	ImageSection,
	ActionButtons,
	UploadProgressNotifications,
} from '../product/inedx';
import Preview from '../product/Preview';
import { Bounce, toast } from 'react-toastify';
import Link from 'next/link';
import PermissionGurd from './PermissionGurd';

interface AdminProductPageProps {
	id?: any;
}

const AdminProductPage = ({ id }: AdminProductPageProps) => {
	const router = useRouter();

	// API hooks
	const [createProductFromAdmin, { isLoading: isCreating }] =
		useAddProductsMutation();
	const [trigger, result] = useUpdateProductsMutation();
	const { data: productData } = useGetByIdQuery(
		{ path: 'products', id: id },
		{ skip: !id }
	);

	const { productForm, setProductForm, resetForm } = useProductForm(productData);
	const [preview, setPreview] = useState(false);
	// console.log('product form:', productForm);
	// UI state
	const [openSections, setOpenSections] = useState({
		productDetails: false,
		size: false,
		offers: false,
		allCategory: false,
		productSku: false,
		measurements: false,
	});
	const [selectedImageIndex, setSelectedImageIndex] = useState(0);

	// Image upload functionality
	const { isUploading, uploadProgress, handleImageUpload, removeImage } =
		useImageUpload(productForm, setProductForm, setSelectedImageIndex);

	const toggleSection = (section: keyof typeof openSections) => {
		setOpenSections(prev => ({
			...prev,
			[section]: !prev[section],
		}));
	};

	const handleCreateProduct = async (e: any) => {
		e.preventDefault();
		try {
			if (id) {
				console.log('edit statL', productForm);
				const response = trigger({
					path: 'products',
					id,
					body: { ...productForm },
				});
				if (response) {
					toast.success('Product updated successfully', {
						position: 'top-right',
						autoClose: 1000,
						hideProgressBar: false,
						closeOnClick: false,
						pauseOnHover: true,
						draggable: true,
						progress: undefined,
						theme: 'dark',
						transition: Bounce,
					});
				}
				router.push('/product-management');
			} else {
				const response = await createProductFromAdmin(productForm).unwrap();
				if (response) {
					toast.success('Product created successfully', {
						position: 'top-right',
						autoClose: 1000,
						hideProgressBar: false,
						closeOnClick: false,
						pauseOnHover: true,
						draggable: true,
						progress: undefined,
						theme: 'dark',
						transition: Bounce,
					});
				}

				router.push('/product-management');
			}
		} catch (error) {
			console.log(error);
		}
	};

	const handleSubmit = async (action: 'save' | 'publish') => {
		try {
			console.log('product form:', productForm.producStock);
			const productData = {
				...productForm,
				status:
					action === 'publish' ? ('published' as const) : ('draft' as const),
				regularPrice: Number(productForm.regularPrice),
				sellPrice: Number(productForm.sellPrice),
				discount: productForm.discount ? Number(productForm.discount) : 0,
				producStock: productForm.producStock
					? Number(productForm.producStock)
					: 0,
				weight: productForm.weight ? Number(productForm.weight) : 0,
				lowStockAlert: productForm.lowStockAlert
					? Number(productForm.lowStockAlert)
					: 0,
				startDate: productForm.startDate
					? new Date(productForm.startDate)
					: null,
				endDate: productForm.endDate ? new Date(productForm.endDate) : null,
			};

			if (id) {
				const response = await trigger({
					path: 'products',
					id,
					body: productData,
				}).unwrap();
				if (response) {
					toast.success('Product published successfully', {
						position: 'top-right',
						autoClose: 1000,
						hideProgressBar: false,
						closeOnClick: false,
						pauseOnHover: true,
						draggable: true,
						progress: undefined,
						theme: 'dark',
						transition: Bounce,
					});
				}
			} else {
				const response = await createProductFromAdmin(productData).unwrap();
				if (response) {
					toast.success('Product Saved successfully', {
						position: 'top-right',
						autoClose: 1000,
						hideProgressBar: false,
						closeOnClick: false,
						pauseOnHover: true,
						draggable: true,
						progress: undefined,
						theme: 'dark',
						transition: Bounce,
					});
				}
			}
		} catch (error) {
			console.error(`Failed to ${action} product:`, error);
		}
	};

	const handleCancel = () => {
		if (
			window.confirm(
				'Are you sure you want to cancel? All unsaved changes will be lost.'
			)
		) {
			resetForm();
			setSelectedImageIndex(0);
			router.push('/product-management');
		}
	};
	// <PermissionGurd permission={['product_management']}></PermissionGurd>
	return (
		<PermissionGurd permission={['product_management']}>
			<div className='min-h-screen space-y-4 p-4 '>
				<div className='p-4 inline-block'>
					<Link href='/product-management'>
						<span className='flex items-center gap-1'>
							<MdArrowBackIosNew /> <strong>Go Back</strong>
						</span>
					</Link>
				</div>
				{/* 2-column layout: left wide, right narrow */}
				<div className='mx-auto grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 items-stretch'>
					{/* Left Section */}
					<div>
						<ProductNameSection
							productForm={productForm}
							setProductForm={setProductForm}
						/>

						<CollapsibleSections
							id={id}
							productForm={productForm}
							setProductForm={setProductForm}
							openSections={openSections}
							toggleSection={toggleSection}
							location='left'
						/>
					</div>

					{/* Right Section */}
					<div className='flex flex-col h-full'>
						<ImageSection
							productForm={productForm}
							setProductForm={setProductForm}
							selectedImageIndex={selectedImageIndex}
							setSelectedImageIndex={setSelectedImageIndex}
							isUploading={isUploading}
							onImageUpload={handleImageUpload}
							onRemoveImage={removeImage}
						/>

						<CollapsibleSections
							id={id}
							productForm={productForm}
							setProductForm={setProductForm}
							openSections={openSections}
							toggleSection={toggleSection}
							location='right'
						/>

						<ActionButtons
							id={id}
							productForm={productForm}
							selectedImageIndex={selectedImageIndex}
							isCreating={isCreating}
							onPreview={() => setPreview(true)}
							onSave={handleCreateProduct}
							onPublish={() => handleSubmit('publish')}
							onCancel={handleCancel}
							paramsFound={true}
						/>
					</div>
				</div>

				<UploadProgressNotifications uploadProgress={uploadProgress} />
			</div>
			{preview && (
				<div
					onClick={() => setPreview(false)}
					className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'
				>
					<Preview productForm={productForm} />
				</div>
			)}
		</PermissionGurd>
	);
};

export default AdminProductPage;
