import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
	useGetByIdQuery,
	usePostMutation,
	useUpdateByIdMutation,
} from '@/app/store/services/commonApi';
import { toast } from 'react-toastify';

interface ContactFormData {
	name: string;
	email: string;
	phone: string;
	address: string;
}

interface ContactInputModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit?: (data: ContactFormData) => void;
	id?: any;
}

const ContactInputModal: React.FC<ContactInputModalProps> = ({
	isOpen,
	onClose,
	onSubmit,
	id,
}) => {
	const { data } = useGetByIdQuery({ path: 'auth', id });
	const [trigger, result] = useUpdateByIdMutation();
	const [formData, setFormData] = useState<ContactFormData>({
		name: '',
		email: '',
		phone: '',
		address: '',
	});

	const [errors, setErrors] = useState<Partial<ContactFormData>>({});

	const validateForm = (): boolean => {
		const newErrors: Partial<ContactFormData> = {};

		if (!formData.name.trim()) {
			newErrors.name = 'Name is required';
		}

		if (!formData.email.trim()) {
			newErrors.email = 'Email is required';
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			newErrors.email = 'Please enter a valid email';
		}

		if (!formData.phone.trim()) {
			newErrors.phone = 'Phone is required';
		} else if (!/^[\+]?[\d\s\-\(\)]{10,}$/.test(formData.phone)) {
			newErrors.phone = 'Please enter a valid phone number';
		}

		if (!formData.address.trim()) {
			newErrors.address = 'Address is required';
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleInputChange = (field: keyof ContactFormData, value: string) => {
		setFormData(prev => ({
			...prev,
			[field]: value,
		}));

		// Clear error for this field when user starts typing
		if (errors[field]) {
			setErrors(prev => ({
				...prev,
				[field]: undefined,
			}));
		}
	};
	const handleUpdate = () => {
		trigger({
			path: 'auth',
			id,
			body: formData,
		});
	};
	const handleSubmit = () => {
		if (validateForm()) {
			// Log to console as requested api auth register

			// Call optional onSubmit callback (useful for RTK integration)
			if (onSubmit) {
				onSubmit(formData);
			}

			// Reset form and close modal
			setFormData({
				name: '',
				email: '',
				phone: '',
				address: '',
			});
			setErrors({});
			onClose();
		}
	};

	const handleClose = () => {
		// Reset form when closing
		setFormData({
			name: '',
			email: '',
			phone: '',
			address: '',
		});
		setErrors({});
		onClose();
	};
	useEffect(() => {
		if (data?.user) {
			setFormData({
				name: data?.user?.name || '',
				email: data?.user?.email || '',
				phone: data?.user?.phone || '',
				address: data?.user?.address || '',
			});
		}
	}, [data]);
	useEffect(() => {
		if (result.isSuccess) {
			toast.success('Customer Updated');
			onClose();
		}
		if (result.isError) {
			toast.error('Failed updating customer');
		}
	}, [result]);

	if (!isOpen) return null;

	return (
		<div className='fixed inset-0 bg-insetBgColor bg-opacity-50 flex items-center justify-center z-50 p-4'>
			<div className='bg-box rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto'>
				{/* Header */}
				<div className='flex items-center justify-between p-6 border-b border-commonBorderColor'>
					<h2 className='text-xl font-semibold text-primaryTextColor'>
						Customer Information
					</h2>
					<button
						onClick={handleClose}
						className='p-1 hover:bg-gray-100 rounded-full transition-colors'
					>
						<X className='w-5 h-5 text-gray-500' />
					</button>
				</div>

				{/* Form */}
				<div className='p-6 space-y-4'>
					{/* Name Field */}
					<div>
						<label
							htmlFor='name'
							className='block text-sm font-medium text-primaryTextColor mb-1'
						>
							Name *
						</label>
						<input
							id='name'
							type='text'
							value={formData.name}
							onChange={e => handleInputChange('name', e.target.value)}
							className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-editColor focus:border-editColor ${
								errors.name ? 'border-cancelColor' : 'border-commonBorderColor'
							}`}
							placeholder='Enter your full name'
						/>
						{errors.name && (
							<p className='mt-1 text-sm text-cancelColor'>{errors.name}</p>
						)}
					</div>

					{/* Email Field */}
					<div>
						<label
							htmlFor='email'
							className='block text-sm font-medium text-gray-700 mb-1'
						>
							Email *
						</label>
						<input
							id='email'
							type='email'
							value={formData.email}
							onChange={e => handleInputChange('email', e.target.value)}
							className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-editColor focus:border-editColor ${
								errors.email ? 'border-cancelColor' : 'border-commonBorderColor'
							}`}
							placeholder='Enter your email address'
						/>
						{errors.email && (
							<p className='mt-1 text-sm text-cancelColor'>{errors.email}</p>
						)}
					</div>

					{/* Phone Field */}
					<div>
						<label
							htmlFor='phone'
							className='block text-sm font-medium text-primaryTextColor mb-1'
						>
							Phone *
						</label>
						<input
							id='phone'
							type='tel'
							value={formData.phone}
							onChange={e => handleInputChange('phone', e.target.value)}
							className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-editColor focus:border-editColor ${
								errors.phone ? 'border-cancelColor' : 'border-commonBorderColor'
							}`}
							placeholder='Enter your phone number'
						/>
						{errors.phone && (
							<p className='mt-1 text-sm text-cancelColor'>{errors.phone}</p>
						)}
					</div>

					{/* Address Field */}
					<div>
						<label
							htmlFor='address'
							className='block text-sm font-medium text-primaryTextColor mb-1'
						>
							Address *
						</label>
						<textarea
							id='address'
							value={formData.address}
							onChange={e => handleInputChange('address', e.target.value)}
							rows={3}
							className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-editColor focus:border-editColor resize-none ${
								errors.address ? 'border-cancelColor' : 'border-commonBorderColor'
							}`}
							placeholder='Enter your full address'
						/>
						{errors.address && (
							<p className='mt-1 text-sm text-cancelColor'>{errors.address}</p>
						)}
					</div>

					{/* Buttons */}
					<div className='flex gap-3 pt-4'>
						<button
							type='button'
							onClick={handleClose}
							className='flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors'
						>
							Cancel
						</button>
						{data ? (
							<button
								type='button'
								onClick={handleUpdate}
								className='cursor-pointer flex-1 px-4 py-2 text-sm font-medium text-white bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors'
							>
								Edit
							</button>
						) : (
							<button
								type='button'
								onClick={handleSubmit}
								className='cursor-pointer flex-1 px-4 py-2 text-sm font-medium text-white  bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors'
							>
								Submit
							</button>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

// Demo component to show how to use the modal
const AddCustomerModal = ({ isModalOpen, setIsModalOpen, id }: any) => {
	const [trigger, result] = usePostMutation();
	// This is where you'd integrate with RTK
	const handleFormSubmit = (data: ContactFormData) => {
		trigger({ path: 'auth/register', body: data });
		// console.log('Form submitted with data:', data);
	};
	useEffect(() => {
		if (result.isSuccess) {
			toast.success('Customer added successfully');
		}
		if (result.isError) {
			toast.error('Error adding customer');
		}
	}, [result.isSuccess]);
	return (
		<div className='min-h-screen bg-box flex items-center justify-center p-4'>
			<ContactInputModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSubmit={handleFormSubmit}
				id={id}
			/>
		</div>
	);
};

export default AddCustomerModal;
