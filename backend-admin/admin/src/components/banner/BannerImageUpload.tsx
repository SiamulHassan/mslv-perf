'use client';
import React, { useRef } from 'react';
import { Plus, X } from 'lucide-react';
import { BtnSecondary } from '../reusableComponents';

interface ImageUploadProps {
	bannerForm: any;
	setBannerForm: any;
	selectedImageIndex: number;
	setSelectedImageIndex: (index: number) => void;
	isUploading: boolean;
	onImageUpload: (files: FileList | null) => void;
	onRemoveImage: (index: number) => void;
	handleCreateBanner: (e: any) => void;
}

const BannerImageUpload: React.FC<ImageUploadProps> = ({
	bannerForm,
	setBannerForm,
	selectedImageIndex,
	setSelectedImageIndex,
	isUploading,
	onImageUpload,
	onRemoveImage,
	handleCreateBanner,
}) => {
	const fileInputRef = useRef<HTMLInputElement>(null);

	const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		onImageUpload(e.target.files);
		if (fileInputRef.current) {
			fileInputRef.current.value = '';
		}
	};

	return (
		<div className='flex w-full justify-center'>
			<div className='bg-box p-4 rounded-2xl w-full md:max-w-[600px]'>
				{/* Hidden file input */}
				<input
					ref={fileInputRef}
					type='file'
					multiple
					accept='image/*'
					onChange={handleFileInputChange}
					className='hidden'
				/>

				{/* Image Upload Section */}
				<div className='w-full flex-grow min-h-[300px] border-2 border-commonBorderColor rounded-lg relative overflow-hidden transition-colors'>
					{bannerForm.images?.length > 0 ? (
						<div className='relative w-full h-full'>
							<img
								src={bannerForm.images[selectedImageIndex]}
								alt={`Product ${selectedImageIndex + 1}`}
								className='w-full h-full object-cover'
							/>
							<div className='absolute inset-0 transition-all duration-200 flex items-center justify-center'>
								<div className='text-white text-center'>
									{/* Upload overlay content can be added here if needed */}
								</div>
							</div>
						</div>
					) : (
						<div className='w-full h-full flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 transition-colors'>
							{/* Empty state content can be added here if needed */}
						</div>
					)}

					{/* Upload Progress Overlay */}
					{isUploading && (
						<div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center'>
							<div className='text-white text-center'>
								<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
								<p>Uploading images...</p>
							</div>
						</div>
					)}
				</div>

				{/* Thumbnails */}
				<div className='flex gap-2 overflow-x-auto py-2'>
					{bannerForm?.images?.map((image: any, index: number) => (
						<div key={index} className='relative flex-shrink-0'>
							<div
								className={`w-16 h-16 border-2 rounded-lg overflow-hidden cursor-pointer transition-all ${selectedImageIndex === index
										? 'border-editColor ring-2 ring-blue-200'
										: 'border-gray-200 hover:border-gray-400'
									}`}
								onClick={() => setSelectedImageIndex(index)}
							>
								<img
									src={image}
									alt={`Thumbnail ${index + 1}`}
									className='w-full h-full object-cover'
								/>
							</div>
							<button
								onClick={e => {
									e.stopPropagation();
									onRemoveImage(index);
								}}
								className='absolute -top-2 -right-1 w-5 h-5 bg-red-800 text-white rounded-full flex items-center justify-center hover:bg-red-500 transition-colors cursor-pointer'
							>
								<X size={12} />
							</button>
						</div>
					))}

					{/* Add more images button */}
					<button
						onClick={() => fileInputRef.current?.click()}
						className='w-16 h-16 border-2 border-commonBorderColor rounded-lg flex items-center justify-center hover:border-gray-400 hover:bg-gray-50 transition-colors flex-shrink-0'
						disabled={isUploading}
					>
						{isUploading ? (
							<div className='animate-spin rounded-full h-6 w-6 border-b-2 border-gray-400'></div>
						) : (
							<Plus
								size={20}
								className='text-white w-6 h-6 bg-black rounded-full'
							/>
						)}
					</button>
				</div>

				{/* link */}
				<input
					type='text'
					value={bannerForm?.link || ''}
					onChange={e =>
						setBannerForm(prev => ({
							...prev,
							link: e.target.value,
						}))
					}
					className='mt-2 w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
					placeholder='Enter Link'
				/>
			</div>
			{/* button */}
			<BtnSecondary onClick={handleCreateBanner}>Upload</BtnSecondary>
		</div>
	);
};

export default BannerImageUpload;
