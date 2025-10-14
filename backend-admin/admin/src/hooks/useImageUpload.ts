import { useState, useCallback } from 'react';
import {
	useUploadFileMutation,
	useDeleteFileMutation,
} from '@/app/store/services/commonApi';
import { ProductForm } from '@/lib/types/productTypes';

export const useImageUpload = (
	productForm: ProductForm,
	setProductForm: React.Dispatch<React.SetStateAction<ProductForm>>,
	setSelectedImageIndex: (index: number) => void
) => {
	const [isUploading, setIsUploading] = useState(false);
	const [uploadProgress, setUploadProgress] = useState<{
		[key: string]: number;
	}>({});

	const [uploadFile] = useUploadFileMutation();
	const [deleteFile] = useDeleteFileMutation();

	const handleImageUpload = useCallback(
		async (files: FileList | null) => {
			if (!files || files.length === 0) return;
			setIsUploading(true);
			try {
				const uploadPromises = Array.from(files).map(async (file, index) => {
					const formData = new FormData();
					formData.append('image', file);
					formData.append('folder', 'products');

					const uploadId = `upload-${Date.now()}-${index}`;
					setUploadProgress(prev => ({ ...prev, [uploadId]: 0 }));

					try {
						const response = await uploadFile(formData).unwrap();
						setUploadProgress(prev => ({ ...prev, [uploadId]: 100 }));
						console.log('Upload response:', response);
						return response.data.url;
					} catch (error) {
						console.error('Upload failed:', error);
						setUploadProgress(prev => ({ ...prev, [uploadId]: -1 }));
						return null;
					}
				});

				const uploadedUrls = await Promise.all(uploadPromises);
				const successfulUploads = uploadedUrls.filter(
					url => url !== null
				) as string[];

				if (successfulUploads.length > 0) {
					setProductForm(prev => ({
						...prev,
						images: [...prev.images, ...successfulUploads],
					}));

					if (productForm?.images.length === 0) {
						setSelectedImageIndex(0);
					}
				}
			} catch (error) {
				console.error('Upload process failed:', error);
			} finally {
				setIsUploading(false);
				setUploadProgress({});
			}
		},
		[
			uploadFile,
			productForm?.images?.length,
			setProductForm,
			setSelectedImageIndex,
		]
	);

	const removeImage = async (index: number) => {
		const imageUrl = productForm.images[index];

		try {
			const urlParts = imageUrl.split('/');
			const key = urlParts[urlParts.length - 1];

			await deleteFile(key).unwrap();

			const newImages = productForm.images.filter((_, i) => i !== index);
			setProductForm(prev => ({
				...prev,
				images: newImages,
			}));

			// Adjust selected index if necessary
			if (index === 0) {
				setSelectedImageIndex(0);
			} else if (index < 0) {
				setSelectedImageIndex(index - 1);
			}
		} catch (error) {
			console.error('Failed to delete image:', error);
		}
	};

	return {
		isUploading,
		uploadProgress,
		handleImageUpload,
		removeImage,
	};
};
