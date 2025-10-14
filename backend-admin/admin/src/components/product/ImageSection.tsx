import React from 'react';
import { ChevronDown } from 'lucide-react';
import ImageUpload from './ImageUpload';
import { ProductForm } from '@/lib/types/productTypes';

interface ImageSectionProps {
	productForm: ProductForm;
	setProductForm: React.Dispatch<React.SetStateAction<ProductForm>>;
	selectedImageIndex: number;
	setSelectedImageIndex: (index: number) => void;
	isUploading: boolean;
	onImageUpload: (files: FileList | null) => void;
	onRemoveImage: (index: number) => void;
}

const ImageSection: React.FC<ImageSectionProps> = props => {
	return (
		<div className='bg-box rounded-2xl p-4 md:p-5 flex flex-col gap-4 flex-1 h-full shadow-sm border border-commonBorderColor'>
			{/* Header */}
			<div className='flex justify-between items-center'>
				<h2 className='text-lg font-medium text-primaryTextColor'>Images</h2>
				<ChevronDown
					size={18}
					className='text-box bg-primaryTextColor w-4 h-4 rounded-full cursor-pointer'
				/>
			</div>

			<ImageUpload {...props} />
		</div>
	);
};

export default ImageSection;
