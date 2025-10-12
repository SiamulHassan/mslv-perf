'use client';

import {
    useAddCategoryMutation,
    useDeleteFileMutation,
    useGetByIdQuery,
    useGetCategoryQuery,
    useUpdateByIdMutation,
    useUploadFileMutation,
} from '@/app/store/services/commonApi';
import { useState, useEffect, useRef, useCallback } from 'react';
import { toast } from 'react-toastify';
import { CategoryFormSections } from '../category-modal';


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

interface CategoryModalProps {
    isOpen: boolean;
    onClose?: () => void;
    navHeightPx?: number;
    id?: any;
}

export default function CategoryEditForm({
    isOpen,
    onClose,
    navHeightPx = 80,
    id,
}: CategoryModalProps) {
    const [uploadFile, { isLoading: isUploadingFile }] = useUploadFileMutation();
    

    const { data: catData } = useGetByIdQuery({ path: 'categories', id: id });
    const [deleteFile] = useDeleteFileMutation();
    const [addCategory, { isLoading: isAddingCategory }] =
        useAddCategoryMutation();
    const { data } = useGetCategoryQuery({ type: 'parent' });

    const imageFileRef = useRef<HTMLInputElement>(null);
    const iconFileRef = useRef<HTMLInputElement>(null);

    const [categoryForm, setCategoryForm] = useState<CategoryForm>({
        image: null,
        imageIcon: null,
        name: '',
        slug: '',
        description: '',
        parentId: '',
        priority: '',
        isActive: false,
        isTopCategory: false,
    });
    const [isUploading, setIsUploading] = useState<'image' | 'icon' | null>(null);
    const [isDeleting, setIsDeleting] = useState<'image' | 'icon' | null>(null);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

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
                setCategoryForm({
                    image: null,
                    imageIcon: null,
                    name: '',
                    slug: '',
                    description: '',
                    parentId: '',
                    priority: '',
                    isActive: false,
                    isTopCategory: false,
                });
                onClose();
            } catch (error: any) {
                console.error('Error creating category:', error);
                toast.error(error?.data?.message || 'Failed to create category.');
            }
        },
        [addCategory, categoryForm, onClose]
    );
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
                parentId: catData?.category?.parentId
                    ? catData?.category?.parentId
                    : '',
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
    }, [catData?.category]);
    if (!isOpen) return null;

    return (
        <CategoryFormSections
            navHeightPx={navHeightPx}
            onClose={onClose}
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
            categories={data?.categories || []}
            handleCreateCategory={handleCreateCategory}
            id={id}
        />
    );
}
