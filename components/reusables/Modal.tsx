'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';

type ModalProps = {
	isOpen: boolean;
	onClose: () => void;
	children: React.ReactNode;
};

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
	useEffect(() => {
		// Close modal on ESC key
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		document.addEventListener('keydown', handleEscape);
		return () => document.removeEventListener('keydown', handleEscape);
	}, [onClose]);

	if (!isOpen) return null;

	return createPortal(
		<div
			className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'
			onClick={onClose} // close on backdrop click
		>
			<div
				className='bg-white dark:bg-gray-800 rounded-md shadow-lg p-6 relative max-w-[365px] xs:max-w-[465px] sm:max-w-[600px] lg:max-w-[1200px] mx-4'
				onClick={e => e.stopPropagation()} // prevent closing when clicking inside
			>
				{/* Close Button */}
				<button
					onClick={onClose}
					className='cursor-pointer absolute top-2 right-3 text-gray-500 hover:text-gray-800 dark:hover:text-white'
				>
					✕
				</button>
				<div className='overflow-y-auto h-[495px] lg:h-[595px] overflow-hidden'>
					{children}
				</div>
			</div>
		</div>,
		document.body
	);
};
export default Modal;
