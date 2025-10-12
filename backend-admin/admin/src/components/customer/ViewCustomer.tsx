import { X, User, Mail, Phone, MapPin } from 'lucide-react';

interface ContactFormData {
	id?: string;
	name: string;
	email: string;
	phone: string;
	address: string;
	createdAt?: string;
	updatedAt?: string;
}

const ViewCustomer = ({ setViewModal, contactData }: any) => {
	console.log('contact data', contactData);
	return (
		<div className='fixed inset-0 bg-black/25 bg-opacity-50 flex items-center justify-center z-50 p-4'>
			<div className='bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto'>
				{/* Header */}
				<div className='flex items-center justify-between p-6 border-b border-gray-200'>
					<div className='flex justify-between items-center gap-3 w-full'>
						<div className='w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center'>
							<User className='w-5 h-5 text-black' />
						</div>
						<span
							onClick={() => setViewModal(false)}
							className='cursor-pointer'
						>
							<X className='w-5 h-5' />
						</span>
					</div>
				</div>

				{/* Content */}
				<div className='space-y-6 p-4'>
					{/* Name */}
					<div className='flex items-start gap-3'>
						<User className='w-5 h-5 text-gray-400 mt-0.5' />
						<div>
							<p className='text-sm font-medium text-gray-500'>Name</p>
							<p className='text-lg text-gray-900'>{contactData.name}</p>
						</div>
					</div>

					{/* Email */}
					<div className='flex items-start gap-3'>
						<Mail className='w-5 h-5 text-gray-400 mt-0.5' />
						<div>
							<p className='text-sm font-medium text-gray-500'>Email</p>
							<a
								href={`mailto:${contactData.email}`}
								className='text-lg text-black hover:text-black transition-colors'
							>
								{contactData.email}
							</a>
						</div>
					</div>

					{/* Phone */}
					<div className='flex items-start gap-3'>
						<Phone className='w-5 h-5 text-gray-400 mt-0.5' />
						<div>
							<p className='text-sm font-medium text-gray-500'>Phone</p>
							<a
								href={`tel:${contactData.phone}`}
								className='text-lg text-black hover:text-black transition-colors'
							>
								{contactData.phone}
							</a>
						</div>
					</div>

					{/* Address */}
					<div className='flex items-start gap-3'>
						<MapPin className='w-5 h-5 text-gray-400 mt-0.5' />
						<div>
							<p className='text-sm font-medium text-gray-500'>Address</p>
							<p className='text-lg text-gray-900 whitespace-pre-line'>
								{contactData.address ? contactData.address : 'N/A'}
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewCustomer;
