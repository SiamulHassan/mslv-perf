'use client';

import {
	useAddCategoryMutation,
	useDeleteFileMutation,
	useGetByIdQuery,
	useGetCategoryQuery,
	useUploadFileMutation,
} from '@/app/store/services/commonApi';
import { useState, useEffect, useRef, useCallback } from 'react';
import { toast } from 'react-toastify';
import { CategoryFormSections } from './index';

interface CategoryForm {
	image: string | null;
	imageIcon: string | null;
	name: string;
	slug: string;
	description: string;
	parentId: string;
	priority: string;
	isActive: boolean;
	isTopCategory: boolean;
}

// Initial state for clean form
const initialFormState: CategoryForm = {
	image: null,
	imageIcon: null,
	name: '',
	slug: '',
	description: '',
	parentId: '',
	priority: '',
	isActive: false,
	isTopCategory: false,
};

interface CategoryModalProps {
	showModal: boolean;
	setShowModal: any;
	navHeightPx?: number;
	id?: any;
	isOpen?: boolean;
	onClose?: () => void;
}

export default function CategoryModal({
	showModal,
	setShowModal,
	// navHeightPx = 80,
	id,
	isOpen,
	onClose,
}: CategoryModalProps) {
	const [uploadFile, { isLoading: isUploadingFile }] = useUploadFileMutation();

	const { data: catData } = useGetByIdQuery(
		{ path: 'categories', id: id },
		{ skip: !id }
	);

	const [deleteFile] = useDeleteFileMutation();
	const [addCategory, { isLoading: isAddingCategory }] =
		useAddCategoryMutation();
	const { data } = useGetCategoryQuery({ type: 'parent' });

	const imageFileRef = useRef<HTMLInputElement>(null);
	const iconFileRef = useRef<HTMLInputElement>(null);

	const [categoryForm, setCategoryForm] = useState<CategoryForm>(initialFormState);
	const [isUploading, setIsUploading] = useState<'image' | 'icon' | null>(null);
	const [isDeleting, setIsDeleting] = useState<'image' | 'icon' | null>(null);

	useEffect(() => {
		document.body.style.overflow = showModal ? 'hidden' : 'auto';
		return () => {
			document.body.style.overflow = 'auto';
		};
	}, [showModal]);

	const handleCreateCategory = useCallback(
		async (e: React.FormEvent) => {
			e.preventDefault();
			if (!categoryForm.name.trim()) {
				toast.error('Category name is required.');
				return;
			}
			try {
				await addCategory({
					...categoryForm,
					priority: categoryForm.priority
						? parseInt(categoryForm.priority, 10)
						: 0,
				}).unwrap();
				toast.success('Category created successfully!');
				setCategoryForm(initialFormState);
				setShowModal((prev: any) => !prev);
			} catch (error: any) {
				console.error('Error creating category:', error);
				toast.error(error?.data?.message || 'Failed to create category.');
			}
		},
		[addCategory, categoryForm, setShowModal]
	);

	useEffect(() => {
		if (showModal && !id) {
			setCategoryForm(initialFormState);
		}
	}, [showModal, id]);

	useEffect(() => {
		if (catData?.category) {
			setCategoryForm({
				image: catData?.category?.image ? catData?.category?.image : null,
				imageIcon: catData?.category?.imageIcon
					? catData?.category?.imageIcon
					: null,
				name: catData?.category?.name ? catData?.category?.name : '',
				slug: catData?.category?.slug ? catData?.category?.slug : '',
				description: catData?.category?.description
					? catData?.category?.description
					: '',
				parentId: catData?.category ? catData?.id : '',
				priority: catData?.category?.priority
					? catData?.category?.priority
					: '',
				isActive: catData?.category?.isActive
					? catData?.category?.isActive
					: false,
				isTopCategory: catData?.category?.isTopCategory
					? catData?.category?.isTopCategory
					: false,
			});
		}
	}, [catData?.category, id]);
	if (!showModal) return null;
	return (
		<CategoryFormSections
			// navHeightPx={navHeightPx}
			onClose={showModal ? () => setShowModal(false) : undefined}
			categoryForm={categoryForm}
			setCategoryForm={setCategoryForm}
			isUploading={isUploading}
			setIsUploading={setIsUploading}
			isDeleting={isDeleting}
			setIsDeleting={setIsDeleting}
			isUploadingFile={isUploadingFile}
			isAddingCategory={isAddingCategory}
			imageFileRef={imageFileRef}
			iconFileRef={iconFileRef}
			uploadFile={uploadFile}
			deleteFile={deleteFile}
			categories={data?.doc || []}
			handleCreateCategory={handleCreateCategory}
			id={id}
			setShowModal={setShowModal}
		/>
	);
}
