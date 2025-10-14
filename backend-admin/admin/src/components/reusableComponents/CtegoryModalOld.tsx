'use client';

import {
	useAddCategoryMutation,
	useDeleteFileMutation,
	useGetCategoryQuery,
	useUploadFileMutation,
} from '@/app/store/services/commonApi';
import { ImagePlus, X, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { toast } from 'react-toastify';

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

interface Category {
	id: string;
	name: string;
}

interface CategoryModalProps {
	isOpen: boolean;
	onClose: () => void;
	navHeightPx?: number;
}

interface ImageUploadProps {
	label: string;
	type: 'image' | 'icon';
	fileRef: React.RefObject<HTMLInputElement>;
	imageUrl: string | null;
	isUploading: boolean;
	isDeleting: boolean;
	onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
	onRemove: () => void;
	isDisabled: boolean;
}

export default function CategoryModal({
	isOpen,
	onClose,
	navHeightPx = 80,
}: CategoryModalProps) {
	// RTK Query hooks
	const [uploadFile, { isLoading: isUploadingFile }] = useUploadFileMutation();
	const [deleteFile] = useDeleteFileMutation();
	const [addCategory, { isLoading: isAddingCategory }] =
		useAddCategoryMutation();
	const { data } = useGetCategoryQuery({ type: 'parent' });

	// Refs for file inputs
	const imageFileRef = useRef<HTMLInputElement>(null);
	const iconFileRef = useRef<HTMLInputElement>(null);

	// Section open state
	const [openSections, setOpenSections] = useState({
		categoryDetails: true,
		iconImage: true,
		description: true,
		parentCategory: true,
		displaySettings: true,
	});

	// Form state for category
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

	// Upload and delete states
	const [isUploading, setIsUploading] = useState<'image' | 'icon' | null>(null);
	const [isDeleting, setIsDeleting] = useState<'image' | 'icon' | null>(null);

	// Render count for debugging
	const renderCountRef = useRef({ image: 0, icon: 0 });

	const toggleSection = (section: keyof typeof openSections) => {
		setOpenSections(prev => ({
			...prev,
			[section]: !prev[section],
		}));
	};

	// Prevent body scroll when modal is open
	useEffect(() => {
		document.body.style.overflow = isOpen ? 'hidden' : 'auto';
		return () => {
			document.body.style.overflow = 'auto';
		};
	}, [isOpen]);

	// Auto-generate slug from name
	useEffect(() => {
		if (categoryForm.name && !categoryForm.slug) {
			setCategoryForm(prev => ({
				...prev,
				slug: categoryForm.name.toLowerCase().replace(/\s+/g, '-'),
			}));
		}
	}, [categoryForm.name]);

	// Debug imageIcon changes (debounced to prevent excessive logging)
	useEffect(() => {
		const timer = setTimeout(() => {
			console.log('categoryForm state updated:', {
				image: categoryForm.image,
				imageIcon: categoryForm.imageIcon,
			});
		}, 500);
		return () => clearTimeout(timer);
	}, [categoryForm.image, categoryForm.imageIcon]);

	// Detect unexpected imageIcon changes
	useEffect(() => {
		console.log('imageIcon changed:', categoryForm.imageIcon);
		if (categoryForm.imageIcon && isDeleting === 'icon') {
			console.warn(
				'Unexpected imageIcon update during deletion:',
				categoryForm.imageIcon
			);
		}
	}, [categoryForm.imageIcon, isDeleting]);

	const handleImageUpload = useCallback(
		async (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'icon') => {
			const files = e.target.files;
			if (!files || files.length === 0) return;

			const file = files[0];
			// Basic validation
			if (file.size > 5 * 1024 * 1024) {
				toast.error('File size exceeds 5MB.');
				return;
			}
			if (!file.type.startsWith('image/')) {
				toast.error('Please upload an image file.');
				return;
			}

			setIsUploading(type);

			try {
				const formData = new FormData();
				formData.append('image', file);
				formData.append('folder', `category/${type}`);

				const response = await uploadFile(formData).unwrap();
				console.log(`Upload ${type} response:`, response);
				const imageUrl = decodeURIComponent(response.data?.url);
				if (!imageUrl) {
					throw new Error('Invalid image URL received from server');
				}

				setCategoryForm(prev => {
					const newState = {
						...prev,
						[type === 'image' ? 'image' : 'imageIcon']: imageUrl,
					};
					console.log(`Updated categoryForm for ${type}:`, newState);
					return newState;
				});
			} catch (error: any) {
				console.error(`Failed to upload ${type}:`, error);
				toast.error(
					error?.data?.message || `Failed to upload ${type}. Please try again.`
				);
			} finally {
				setIsUploading(null);
				// Reset file input
				if (type === 'image' && imageFileRef.current) {
					imageFileRef.current.value = '';
				} else if (type === 'icon' && iconFileRef.current) {
					iconFileRef.current.value = '';
				}
			}
		},
		[uploadFile]
	);

	const handleImageRemove = useCallback(async () => {
		const imageUrl = categoryForm.image;
		if (!imageUrl) {
			console.log('No image URL to delete');
			return;
		}

		console.log('Attempting to remove image with URL:', imageUrl);
		// Clear image immediately to show placeholder UI
		setCategoryForm(prev => ({
			...prev,
			image: null,
		}));
		setIsDeleting('image');
		try {
			const urlParts = imageUrl.split('/');
			const key = urlParts[urlParts.length - 1];
			const deleteResult = await deleteFile(key).unwrap();
			console.log('Delete image result:', deleteResult);
			toast.success('Image removed successfully.');
		} catch (error: any) {
			console.error('Failed to delete image:', error);
			toast.error(
				error?.data?.message || 'Failed to delete image. Please try again.'
			);
			// Revert state on failure
			setCategoryForm(prev => ({
				...prev,
				image: imageUrl,
			}));
		} finally {
			setIsDeleting(null);
		}
	}, [deleteFile, categoryForm.image]);

	const handleIconRemove = useCallback(async () => {
		const imageUrl = categoryForm.imageIcon;
		if (!imageUrl) {
			console.log('No icon URL to delete');
			return;
		}

		console.log('Attempting to remove icon with URL:', imageUrl);
		// Clear imageIcon immediately to show placeholder UI
		setCategoryForm(prev => ({
			...prev,
			imageIcon: null,
		}));
		setIsDeleting('icon');
		try {
			const urlParts = imageUrl.split('/');
			const key = urlParts[urlParts.length - 1];
			const deleteResult = await deleteFile(key).unwrap();
			console.log('Delete icon result:', deleteResult);
			toast.success('Icon removed successfully.');
		} catch (error: any) {
			console.error('Failed to delete icon:', error);
			toast.error(
				error?.data?.message || 'Failed to delete icon. Please try again.'
			);
			// Revert state on failure
			setCategoryForm(prev => ({
				...prev,
				imageIcon: imageUrl,
			}));
		} finally {
			setIsDeleting(null);
		}
	}, [deleteFile, categoryForm.imageIcon]);

	const handleCreateCategory = async (e: React.FormEvent) => {
		e.preventDefault();

		// Basic form validation
		if (!categoryForm.name.trim()) {
			toast.error('Category name is required.');
			return;
		}

		try {
			const formData = {
				...categoryForm,
				priority: categoryForm.priority
					? parseInt(categoryForm.priority, 10)
					: 0,
			};

			await addCategory(formData).unwrap();
			toast.success('Category created successfully!');

			// Reset form and close modal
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
			toast.error(
				error?.data?.message || 'Failed to create category. Please try again.'
			);
		}
	};

	// Category Image Upload Component
	const CategoryImageUpload = ({
		label,
		type,
		fileRef,
		imageUrl,
		isUploading,
		isDeleting,
		onUpload,
		onRemove,
		isDisabled,
	}: ImageUploadProps) => {
		renderCountRef.current[type]++;
		console.log(
			`Rendering CategoryImageUpload for ${type} (render ${renderCountRef.current[type]}):`,
			imageUrl
		);
		return (
			<div>
				<label className='block text-primaryTextColor text-sm font-medium mb-2'>
					{label}
				</label>
				<div className='relative'>
					<input
						key={`${type}-input-${imageUrl || 'empty'}`}
						ref={fileRef}
						type='file'
						accept='image/*'
						onChange={onUpload}
						className='hidden'
						disabled={isDisabled || isDeleting}
					/>
					{imageUrl && !isDeleting && imageUrl.trim() ? (
						<div className='relative w-32 h-32 lg:w-40 lg:h-40 rounded-lg overflow-hidden border-2 border-commonBorderColor'>
							<img
								src={`${imageUrl}?t=${Date.now()}`}
								alt={`${label} preview`}
								className='w-full h-full object-cover'
								onError={e => {
									console.error(`Failed to load ${type} image:`, {
										error: e,
										url: imageUrl,
										status: (e.nativeEvent as any)?.target?.status,
										statusText: (e.nativeEvent as any)?.target?.statusText,
									});
									toast.error(`Failed to load ${type} image.`);
								}}
								onLoad={() => console.log(`Loaded ${type} image: ${imageUrl}`)}
							/>
							<div className='absolute top-2 right-2'>
								<button
									type='button'
									onClick={onRemove}
									className='p-1.5 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors'
									title={`Remove ${type}`}
									disabled={isDisabled || isDeleting}
								>
									<Trash2 size={14} className='text-cancelColor' />
								</button>
							</div>
							{isDeleting && (
								<div className='absolute inset-0 bg-insetBgColor bg-opacity-50 flex items-center justify-center'>
									<div className='text-white text-center'>
										<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
										<p>Deleting {type}...</p>
									</div>
								</div>
							)}
						</div>
					) : (
						<div
							onClick={() => fileRef.current?.click()}
							className='w-32 h-32 lg:w-40 lg:h-40 border-2 border-dashed border-commonBorderColor flex flex-col items-center justify-center gap-2 text-gray-400 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-colors'
						>
							<ImagePlus size={28} color='gray' />
							<span>Add {label}</span>
							{isUploading && (
								<div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center'>
									<div className='text-white text-center'>
										<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
										<p>Uploading {type}...</p>
									</div>
								</div>
							)}
						</div>
					)}
				</div>
			</div>
		);
	};

	// Icon Image Upload Component
	const IconImageUpload = ({
		label,
		type,
		fileRef,
		imageUrl,
		isUploading,
		isDeleting,
		onUpload,
		onRemove,
		isDisabled,
	}: ImageUploadProps) => {
		renderCountRef.current[type]++;
		console.log(
			`Rendering IconImageUpload for ${type} (render ${renderCountRef.current[type]}):`,
			imageUrl
		);
		return (
			<div>
				<label className='block text-gray-800 text-sm font-medium mb-2'>
					{label}
				</label>
				<div className='relative'>
					<input
						key={`${type}-input-${imageUrl || 'empty'}-${Date.now()}`}
						ref={fileRef}
						type='file'
						accept='image/*'
						onChange={onUpload}
						className='hidden'
						disabled={isDisabled || isDeleting}
					/>
					{imageUrl && !isDeleting && imageUrl.trim() ? (
						<div className='relative w-32 h-32 lg:w-40 lg:h-40 rounded-lg overflow-hidden border-2 border-gray-200'>
							<img
								src={`${imageUrl}?t=${Date.now()}`}
								alt={`${label} preview`}
								className='w-full h-full object-cover'
								onError={e => {
									console.error(`Failed to load ${type} image:`, {
										error: e,
										url: imageUrl,
										status: (e.nativeEvent as any)?.target?.status,
										statusText: (e.nativeEvent as any)?.target?.statusText,
									});
									toast.error(`Failed to load ${type} image.`);
								}}
								onLoad={() => console.log(`Loaded ${type} image: ${imageUrl}`)}
							/>
							<div className='absolute top-2 right-2'>
								<button
									type='button'
									onClick={onRemove}
									className='p-1.5 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors'
									title={`Remove ${type}`}
									disabled={isDisabled || isDeleting}
								>
									<Trash2 size={14} className='text-cancelColor' />
								</button>
							</div>
							{isDeleting && (
								<div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center'>
									<div className='text-white text-center'>
										<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
										<p>Deleting {type}...</p>
									</div>
								</div>
							)}
						</div>
					) : (
						<div
							onClick={() => fileRef.current?.click()}
							className='w-32 h-32 lg:w-40 lg:h-40 border-2 border-dashed border-commonBorderColor flex flex-col items-center justify-center gap-2 text-gray-400 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-colors'
						>
							<ImagePlus size={28} color='gray' />
							<span>Add {label}</span>
							{isUploading && (
								<div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center'>
									<div className='text-white text-center'>
										<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
										<p>Uploading {type}...</p>
									</div>
								</div>
							)}
						</div>
					)}
				</div>
			</div>
		);
	};

	// Early return after all hooks
	if (!isOpen) return null;

	return (
		<div
			className='fixed inset-0 z-[60]'
			style={{ top: `${navHeightPx}px` }}
			role='dialog'
			aria-modal='true'
		>
			{/* Dim backdrop */}
			<div
				className='absolute inset-0 bg-black/30 backdrop-blur-[2px]'
				onClick={onClose}
			/>

			{/* Scrollable wrapper */}
			<div
				className='relative z-10 flex items-start justify-center p-4 overflow-y-auto'
				style={{ height: `calc(100vh - ${navHeightPx}px)` }}
			>
				{/* Modal box */}
				<div className='w-full max-w-3xl bg-white rounded-2xl shadow-xl p-6 my-auto'>
					{/* Header */}
					<div className='flex justify-between items-center mb-6'>
						<h2 className='text-xl font-semibold text-black'>Add Category</h2>
						<button
							onClick={onClose}
							className='text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100'
						>
							<X size={22} />
						</button>
					</div>

					{/* Form */}
					<form className='space-y-6' onSubmit={handleCreateCategory}>
						{/* Category Details */}
						<div className='space-y-5 border-2 border-gray-200 p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('categoryDetails')}
							>
								<h3 className='text-lg font-medium text-black'>
									Category Details
								</h3>
								{openSections.categoryDetails ? (
									<ChevronUp size={20} color='gray' />
								) : (
									<ChevronDown size={20} color='gray' />
								)}
							</div>
							{openSections.categoryDetails && (
								<div className='space-y-3 pt-3'>
									<CategoryImageUpload
										key={`image-${categoryForm.image || 'empty'}`}
										label='Image'
										type='image'
										fileRef={imageFileRef}
										imageUrl={categoryForm.image}
										isUploading={isUploading === 'image'}
										isDeleting={isDeleting === 'image'}
										onUpload={e => handleImageUpload(e, 'image')}
										onRemove={handleImageRemove}
										isDisabled={
											isUploadingFile ||
											isUploading !== null ||
											isAddingCategory
										}
									/>
									<div>
										<label className='block text-gray-800 text-sm font-medium mb-2'>
											Name *
										</label>
										<input
											type='text'
											placeholder='Name'
											value={categoryForm.name}
											onChange={e =>
												setCategoryForm(prev => ({
													...prev,
													name: e.target.value,
												}))
											}
											className='w-full mt-1 px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 font-medium text-gray-700 focus:ring-black'
											required
										/>
									</div>
									<div>
										<label className='block text-gray-800 text-sm font-medium mb-2'>
											Slug
										</label>
										<input
											type='text'
											placeholder='Slug'
											value={categoryForm.slug}
											onChange={e =>
												setCategoryForm(prev => ({
													...prev,
													slug: e.target.value,
												}))
											}
											className='w-full mt-1 px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none text-gray-700 font-medium focus:ring-2 focus:ring-black'
										/>
										<p className='text-xs text-gray-500 mt-1'>
											This text will be used as part of the URL for this
											category. Leave it empty to auto-generate.
										</p>
									</div>
								</div>
							)}
						</div>

						{/* Icon Image Section */}
						<div className='space-y-5 border-2 border-gray-200 p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('iconImage')}
							>
								<h3 className='text-lg font-medium text-black'>Icon Image</h3>
								{openSections.iconImage ? (
									<ChevronUp size={20} color='gray' />
								) : (
									<ChevronDown size={20} color='gray' />
								)}
							</div>
							{openSections.iconImage && (
								<div className='space-y-3 pt-3'>
									<IconImageUpload
										key={`icon-${
											categoryForm.imageIcon || 'empty'
										}-${Date.now()}`}
										label='Icon'
										type='icon'
										fileRef={iconFileRef}
										imageUrl={categoryForm.imageIcon}
										isUploading={isUploading === 'icon'}
										isDeleting={isDeleting === 'icon'}
										onUpload={e => handleImageUpload(e, 'icon')}
										onRemove={handleIconRemove}
										isDisabled={
											isUploadingFile ||
											isUploading !== null ||
											isAddingCategory
										}
									/>
								</div>
							)}
						</div>

						{/* Description */}
						<div className='space-y-5 border-2 border-gray-200 p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('description')}
							>
								<h3 className='text-lg font-medium text-black'>Description</h3>
								{openSections.description ? (
									<ChevronUp size={20} color='gray' />
								) : (
									<ChevronDown size={20} color='gray' />
								)}
							</div>
							{openSections.description && (
								<div className='pt-3'>
									<label className='block text-gray-800 text-sm font-medium mb-2'>
										Description
									</label>
									<textarea
										placeholder='Description'
										value={categoryForm.description}
										onChange={e =>
											setCategoryForm(prev => ({
												...prev,
												description: e.target.value,
											}))
										}
										className='w-full mt-1 px-4 py-4 rounded-lg border-2 border-gray-200 text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-black'
										rows={4}
									/>
								</div>
							)}
						</div>

						{/* Parent Category */}
						<div className='space-y-5 border-2 border-gray-200 p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('parentCategory')}
							>
								<h3 className='text-lg font-medium text-black'>
									Parent Category
								</h3>
								{openSections.parentCategory ? (
									<ChevronUp size={20} color='gray' />
								) : (
									<ChevronDown size={20} color='gray' />
								)}
							</div>
							{openSections.parentCategory && (
								<div className='pt-3'>
									<label className='block text-gray-800 text-sm font-medium mb-2'>
										Parent Category
									</label>
									<select
										value={categoryForm.parentId}
										onChange={e =>
											setCategoryForm(prev => ({
												...prev,
												parentId: e.target.value,
											}))
										}
										className='w-full border-2 text-gray-400 border-gray-200 rounded-lg p-2'
									>
										<option value=''>Select Category</option>
										{data?.categories.map((item: Category) => (
											<option key={item.id} value={item.id}>
												{item.name}
											</option>
										))}
									</select>
								</div>
							)}
						</div>

						{/* Display Settings */}
						<div className='space-y-5 border-2 border-gray-200 p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('displaySettings')}
							>
								<h3 className='text-lg font-medium text-black'>
									Display Settings
								</h3>
								{openSections.displaySettings ? (
									<ChevronUp size={20} color='gray' />
								) : (
									<ChevronDown size={20} color='gray' />
								)}
							</div>
							{openSections.displaySettings && (
								<div className='pt-3'>
									<p className='text-gray-800 mb-4'>
										Select the display settings for this category
									</p>
									<label className='block text-gray-800 text-sm font-medium mb-2'>
										Priority
									</label>
									<input
										type='number'
										placeholder='Priority'
										value={categoryForm.priority}
										onChange={e =>
											setCategoryForm(prev => ({
												...prev,
												priority: e.target.value,
											}))
										}
										className='w-full mt-1 px-4 py-2 rounded-lg border-2 border-gray-200 text-gray-700 font-medium mb-6 focus:outline-none focus:ring-2 focus:ring-black'
									/>
									<div className='grid grid-cols-2 gap-3'>
										<div className='space-y-2'>
											<h3 className='text-gray-800 font-semibold'>Is Active</h3>
											<label className='flex items-center gap-2 text-gray-800 font-medium'>
												<input
													type='checkbox'
													checked={categoryForm.isActive}
													onChange={e =>
														setCategoryForm(prev => ({
															...prev,
															isActive: e.target.checked,
														}))
													}
													className='w-4 h-4'
												/>
												Is Active
											</label>
										</div>
										<div className='space-y-2'>
											<h3 className='text-gray-800 font-semibold'>
												Is Top Category
											</h3>
											<label className='flex items-center gap-2 text-gray-800 font-medium'>
												<input
													type='checkbox'
													checked={categoryForm.isTopCategory}
													onChange={e =>
														setCategoryForm(prev => ({
															...prev,
															isTopCategory: e.target.checked,
														}))
													}
													className='w-4 h-4'
												/>
												Is Top Category
											</label>
										</div>
									</div>
								</div>
							)}
						</div>

						{/* Footer */}
						<div className='flex justify-end gap-3 mt-6'>
							<button
								type='submit'
								className='px-6 py-2 rounded-full bg-black text-white hover:bg-gray-800 flex items-center gap-2'
								disabled={
									isUploadingFile ||
									isUploading !== null ||
									isAddingCategory ||
									isDeleting !== null
								}
							>
								{isAddingCategory ? (
									<div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white'></div>
								) : (
									'Save'
								)}
							</button>
							<button
								onClick={onClose}
								className='px-6 py-2 rounded-full bg-gray-200 text-black hover:bg-gray-300'
							>
								Cancel
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
}
