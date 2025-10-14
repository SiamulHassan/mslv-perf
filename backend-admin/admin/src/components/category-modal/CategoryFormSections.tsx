'use client';
import { X, ChevronDown, ChevronUp } from 'lucide-react';
import {
	useState,
	Dispatch,
	SetStateAction,
	RefObject,
	FormEvent,
} from 'react';
import { CategoryImageUpload, IconImageUpload } from './index';
import { Bounce, toast } from 'react-toastify';
import { useUpdateByIdMutation } from '@/app/store/services/commonApi';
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

interface CategoryFormSectionsProps {
	navHeightPx?: number;
	onClose: () => void;
	categoryForm: CategoryForm;
	setCategoryForm: Dispatch<SetStateAction<CategoryForm>>;
	isUploading: 'image' | 'icon' | null;
	setIsUploading: Dispatch<SetStateAction<'image' | 'icon' | null>>;
	isDeleting: 'image' | 'icon' | null;
	setIsDeleting: Dispatch<SetStateAction<'image' | 'icon' | null>>;
	isUploadingFile: boolean;
	isAddingCategory: boolean;
	imageFileRef: RefObject<HTMLInputElement>;
	iconFileRef: RefObject<HTMLInputElement>;
	uploadFile: any;
	deleteFile: any;
	categories: Category[];
	handleCreateCategory: (e: FormEvent) => void;
	id?: any;
	setShowModal?: any;
}

export default function CategoryFormSections({
	navHeightPx,
	onClose,
	categoryForm,
	setCategoryForm,
	isUploading,
	setIsUploading,
	isDeleting,
	setIsDeleting,
	isUploadingFile,
	isAddingCategory,
	imageFileRef,
	iconFileRef,
	uploadFile,
	deleteFile,
	categories,
	id,
	setShowModal,
	handleCreateCategory,
}: CategoryFormSectionsProps) {
	const [trigger] = useUpdateByIdMutation();
	const [openSections, setOpenSections] = useState({
		categoryDetails: true,
		iconImage: true,
		description: true,
		parentCategory: true,
		displaySettings: true,
	});

	const toggleSection = (section: keyof typeof openSections) => {
		setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
	};
	const handleUpdate = (e: any) => {
		e.preventDefault();
		trigger({
			path: 'categories',
			id: id,
			body: {
				...categoryForm,
			},
		}).unwrap();
		onClose();
		// setShowModal(false);
	};
	const handleImageUpload = async (
		e: React.ChangeEvent<HTMLInputElement>,
		type: 'image' | 'icon'
	) => {
		const files = e.target.files;
		if (!files || files.length === 0) return;
		const file = files[0];
		if (file.size > 5 * 1024 * 1024)
			return toast.error('File size exceeds 5MB.');
		if (!file.type.startsWith('image/'))
			return toast.error('Please upload an image file.');
		setIsUploading(type);
		try {
			const formData = new FormData();
			formData.append('image', file);
			formData.append('folder', `category/${type}`);
			const response = await uploadFile(formData).unwrap();
			const imageUrl = decodeURIComponent(response.data?.url);
			if (!imageUrl) throw new Error('Invalid image URL received from server');
			setCategoryForm(prev => ({
				...prev,
				[type === 'image' ? 'image' : 'imageIcon']: imageUrl,
			}));
		} catch (error: any) {
			console.error(`Failed to upload ${type}:`, error);
			toast.error(error?.data?.message || `Failed to upload ${type}.`);
		} finally {
			setIsUploading(null);
			if (type === 'image' && imageFileRef.current)
				imageFileRef.current.value = '';
			else if (type === 'icon' && iconFileRef.current)
				iconFileRef.current.value = '';
		}
	};

	const handleImageRemove = async () => {
		const imageUrl = categoryForm.image;
		if (!imageUrl) return;
		setCategoryForm(prev => ({ ...prev, image: null }));
		setIsDeleting('image');
		try {
			const key = imageUrl.split('/').pop();
			await deleteFile(key).unwrap();
			toast.success('Image removed successfully.', {
				position: 'top-right',
				autoClose: 1000,
				progress: undefined,
				theme: 'dark',
				transition: Bounce,
			});
		} catch (error: any) {
			// console.error('Failed to delete image:', error);
			toast.error(error?.data?.message || 'Failed to delete image.');
			setCategoryForm(prev => ({ ...prev, image: imageUrl }));
		} finally {
			setIsDeleting(null);
		}
	};

	const handleIconRemove = async () => {
		const imageUrl = categoryForm.imageIcon;
		if (!imageUrl) return;
		setCategoryForm(prev => ({ ...prev, imageIcon: null }));
		setIsDeleting('icon');
		try {
			const key = imageUrl.split('/').pop();
			await deleteFile(key).unwrap();
			toast.success('Icon removed successfully.');
		} catch (error: any) {
			// console.error('Failed to delete icon:', error);
			toast.error(error?.data?.message || 'Failed to delete icon.');
			setCategoryForm(prev => ({ ...prev, imageIcon: imageUrl }));
		} finally {
			setIsDeleting(null);
		}
	};
	console.log(categories);
	return (
		<div className='fixed inset-0 z-[60]' role='dialog' aria-modal='true'>
			<div
				className='absolute inset-0 bg-insetBgColor backdrop-blur-[2px]'
				onClick={onClose}
			/>
			<div
				className='relative z-10 flex items-start justify-center p-4 overflow-y-auto'
				style={{ height: `calc(100vh)` }}
			>
				<div className='w-full max-w-3xl bg-box rounded-2xl shadow-xl p-6 my-auto'>
					<div className='flex justify-between items-center mb-6'>
						<h2 className='text-xl font-semibold text-primaryTextColor'>
							Add Category
						</h2>
						<button
							onClick={onClose}
							className='text-gray-500 hover:text-primaryTextColor p-1 rounded-full hover:bg-gray-100'
						>
							<X size={22} />
						</button>
					</div>
					<form
						className='space-y-6'
						onSubmit={id ? handleUpdate : handleCreateCategory}
					>
						<div className='space-y-5 border-2 border-commonBorderColor p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('categoryDetails')}
							>
								<h3 className='text-lg font-medium text-primaryTextColor'>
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
										onUpload={(e:any) => handleImageUpload(e, 'image')}
										onRemove={handleImageRemove}
										isDisabled={
											isUploadingFile ||
											isUploading !== null ||
											isAddingCategory
										}
									/>
									<div>
										<label className='block text-primaryTextColor text-sm font-medium mb-2'>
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
											className='w-full mt-1 px-4 py-2 rounded-lg border-2 border-commonBorderColor focus:outline-none focus:ring-2 font-medium text-primaryTextColor focus:ring-black'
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
											className='w-full mt-1 px-4 py-2 rounded-lg border-2 border-commonBorderColor focus:outline-none text-primaryTextColor font-medium focus:ring-2 focus:ring-black'
										/>
										<p className='text-xs text-gray-500 mt-1'>
											This text will be used as part of the URL for this
											category. Leave it empty to auto-generate.
										</p>
									</div>
								</div>
							)}
						</div>
						<div className='space-y-5 border-2 border-gray-200 p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('iconImage')}
							>
								<h3 className='text-lg font-medium text-primaryTextColor'>
									Icon Image
								</h3>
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
						<div className='space-y-5 border-2 border-gray-200 p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('description')}
							>
								<h3 className='text-lg font-medium text-primaryTextColor'>
									Description
								</h3>
								{openSections.description ? (
									<ChevronUp size={20} color='gray' />
								) : (
									<ChevronDown size={20} color='gray' />
								)}
							</div>
							{openSections.description && (
								<div className='pt-3'>
									<label className='block text-primaryTextColor text-sm font-medium mb-2'>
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
										className='w-full mt-1 px-4 py-4 rounded-lg border-2 border-commonBorderColor text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-black'
										rows={4}
									/>
								</div>
							)}
						</div>
						<div className='space-y-5 border-2 border-commonBorderColor p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('parentCategory')}
							>
								<h3 className='text-lg font-medium text-primaryTextColor'>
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
									<label className='block text-primaryTextColor text-sm font-medium mb-2'>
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
										className='w-full border-2 text-gray-400 border-commonBorderColor rounded-lg p-2'
									>
										<option value=''>Select Category</option>
										{categories.map((item: Category) => (
											<option key={item.id} value={item.id}>
												{item.name}
											</option>
										))}
									</select>
								</div>
							)}
						</div>
						<div className='space-y-5 border-2 border-commonBorderColor p-4 rounded-lg'>
							<div
								className='flex justify-between items-center cursor-pointer'
								onClick={() => toggleSection('displaySettings')}
							>
								<h3 className='text-lg font-medium text-primaryTextColor'>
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
									<p className='text-primaryTextColor mb-4'>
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
										className='w-full mt-1 px-4 py-2 rounded-lg border-2 border-commonBorderColor text-primaryTextColor font-medium mb-6 focus:outline-none focus:ring-2 focus:ring-black'
									/>
									<div className='grid grid-cols-2 gap-3'>
										<div className='space-y-2'>
											<h3 className='text-primaryTextColor font-semibold'>
												Is Active
											</h3>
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
											<h3 className='text-primaryTextColor font-semibold'>
												Is Top Category
											</h3>
											<label className='flex items-center gap-2 text-primaryTextColor font-medium'>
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
						<div className='flex justify-end gap-3 mt-6'>
							<button
								type='submit'
								// onClick={id ? handleUpdate : handleCreateCategory}
								className='px-6 py-2 rounded-full bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white flex items-center gap-2 cursor-pointer'
								disabled={
									isUploadingFile ||
									isUploading !== null ||
									isAddingCategory ||
									isDeleting !== null
								}
							>
								{isAddingCategory ? (
									<div className='animate-spin rounded-full h-5 w-5 border-b-2 border-commonBorderColor'></div>
								) : (
									<span>{id ? 'Update' : 'Save'}</span>
								)}
							</button>
							<button
								onClick={onClose}
								className='px-6 py-2 rounded-full bg-gray-200 text-primaryTextColor hover:bg-gray-300 cursor-pointer'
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
