'use client';

import { useEffect, useState } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import ProductCard from '@/components/reusableComponents/ProductCard';
import { Plus, Printer, RotateCcw } from 'lucide-react';
import {
	CreateCollection,
	PrintInvoiceModal,
	ProductsTable,
} from '@/components';
import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';
import {
	useGetProductsQuery,
	usePostMutation,
} from '../store/services/commonApi';
import { toast } from 'react-toastify';

export default function ProductManagementPage() {
	const [trigger, result] = usePostMutation();
	const { data: productsData, isLoading } = useGetProductsQuery({});
	console.log('from query path', productsData?.doc);

	const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
	const [isCollectionOpen, setIsCollectionOpen] = useState(false);
	const [collections, setCollections] = useState({ name: '', description: '' });
	const cards = [
		{
			title: 'Add Product',
			icon: <Plus size={18} className='text-[#55b9e8]' />,
			bgColor: 'bg-[#ecf1fb]',
			textColor: 'text-[#242529]',
			borderColor: 'border-[#dde9f8]',
			link: '/product-management/add-product',
			onClick: () => {},
		},
		{
			title: 'Coupons',
			icon: <Plus size={18} className='text-[#55b9e8]' />,
			bgColor: 'bg-[#d9f8f8]',
			textColor: 'text-[#242529]',
			borderColor: 'border-[#dde9f8]',
			onClick: () => setIsCollectionOpen(!isCollectionOpen),
		},
		{
			title: 'Combo Product',
			icon: <Printer size={18} className='text-[#9fcc7f]' />,
			bgColor: 'bg-[#e4f0da]',
			textColor: 'text-[#242529]',
			borderColor: 'border-[#d7e8c7]',
			onClick: () => setIsInvoiceOpen(true),
		},
		{
			title: 'Reviews & Ratings',
			icon: <RotateCcw size={18} className='text-[#f7be8e]' />,
			bgColor: 'bg-[#f8f3ec]',
			textColor: 'text-[#242529]',
			borderColor: 'border-[#f8d4b5]',
			onClick: () => {},
		}
		// {
		// 	title: 'Cancel Entry',
		// 	icon: <XCircle size={18} className='text-[#ea4c48]' />,
		// 	bgColor: 'bg-[#fce1d9]',
		// 	textColor: 'text-[#242529]',
		// 	borderColor: 'border-[#f6b2a3]',
		// 	onClick: () => {},
		// },
		// {
		// 	title: 'Product Code',
		// 	icon: <XCircle size={18} className='text-[#ea4c48]' />,
		// 	bgColor: 'bg-[#bee3ee]',
		// 	textColor: 'text-[#242529]',
		// 	borderColor: 'border-[#bee3ee]',
		// 	link: '/product-management/generate-code',
		// },
	];
	const handleCreateCollection = () => {
		trigger({
			path: 'collections',
			body: collections,
		});
		setIsCollectionOpen(false);
		setCollections({ name: '', description: '' });
	};
	useEffect(() => {
		if (result.isSuccess) {
			toast.success('Collection created');
		}
		if (result.isError) {
			toast.error('Error creating collection');
		}
		setIsCollectionOpen(false);
	}, [result]);
	return (
		<AdminGuard>
			<PageLayout>
				<PermissionGurd permission={['product_management']}>
					<div className='min-h-screen space-y-4'>
						{/* collection */}
						<CreateCollection
							isCollectionOpen={isCollectionOpen}
							setIsCollectionOpen={setIsCollectionOpen}
							collections={collections}
							setCollections={setCollections}
							handleCreateCollection={handleCreateCollection}
						/>

						{/* Cards Section */}
						<div className='w-full mx-auto'>
							<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
								{cards.map((card, i) => (
									<ProductCard
										key={i}
										title={card.title}
										icon={card.icon}
										bgColor={card.bgColor}
										textColor={card.textColor}
										borderColor={card.borderColor}
										onClick={card.onClick}
										link={card.link}
									/>
								))}
							</div>
						</div>

						{/* Products Table Section */}
						<ProductsTable products={productsData?.doc} isLoading={isLoading}/>

						{/* Print Invoice Modal */}
						<PrintInvoiceModal
							isOpen={isInvoiceOpen}
							onClose={() => setIsInvoiceOpen(false)}
						/>
					</div>
				</PermissionGurd>
			</PageLayout>
		</AdminGuard>
	);
}
