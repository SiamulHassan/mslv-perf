'use client';
import { ImagePlus, Trash2 } from 'lucide-react';
import { useRef } from 'react';
import { toast } from 'react-toastify';

interface ImageUploadProps {
	label: string;
	type: 'icon';
	fileRef: React.RefObject<HTMLInputElement>;
	imageUrl: string | null;
	isUploading: boolean;
	isDeleting: boolean;
	onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
	onRemove: () => void;
	isDisabled: boolean;
}

export default function IconImageUpload({
	label,
	type,
	fileRef,
	imageUrl,
	isUploading,
	isDeleting,
	onUpload,
	onRemove,
	isDisabled,
}: ImageUploadProps) {
	const renderCountRef = useRef(0);
	renderCountRef.current++;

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
						/>
						<div className='absolute top-2 right-2'>
							<button
								type='button'
								onClick={onRemove}
								className='p-1.5 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors'
								title={`Remove ${type}`}
								disabled={isDisabled || isDeleting}
							>
								<Trash2 size={14} className='text-red-500' />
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
						className='w-32 h-32 lg:w-40 lg:h-40 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 text-gray-400 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-colors'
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
}
