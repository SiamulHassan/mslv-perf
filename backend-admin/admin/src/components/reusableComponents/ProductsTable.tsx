'use client';

import { FC, useMemo, useState } from 'react';
import { ArrowUpDown, Plus, Download, Upload, Funnel } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
	useDeleteProductMutation,
	useGetAllQuery,
	usePostMutation,
} from '@/app/store/services/commonApi';
import CollectionSelect from '../product/CollectionSelect';
import { BtnSecondary } from './index';
import {
	MobileLayout,
	ProductPagination,
	ProductTableUi,
} from '../product-table/index';
import { Bounce, toast } from 'react-toastify';


type ProductsTableProps = {
	products: any;
	isLoading?: boolean;
};

const ProductsTable: FC<ProductsTableProps> = ({ products, isLoading }) => {
	const [selectedCollection, setSelectedCollection] = useState('');
	const { data: collectionData } = useGetAllQuery({ path: 'collections' });
	console.log('collection', collectionData);
	const [deleteProductId] = useDeleteProductMutation();
	const [trigger, result] = usePostMutation();

	const router = useRouter();

	const handleEdit = (id: string) => {
		router.push(`/product-management/add-product/${id}`);
	};

	const handleDelete = (id: string) => {
		try {
			const response = deleteProductId(id).unwrap();
			if (response) {
				toast.success('Product deleted successfully', {
					position: "top-right",
					autoClose: 1000,
					hideProgressBar: false,
					closeOnClick: false,
					pauseOnHover: true,
					draggable: true,
					progress: undefined,
					theme: "dark",
					transition: Bounce,
				});
			}
			console.log(response);
		} catch (error) {
			console.log(error);
		}
	};
	const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

	const toggleProduct = (id: string) => {
		setSelectedProducts(prev =>
			prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
		);
	};

	const toggleAll = () => {
		if (selectedProducts.length === products.length) {
			setSelectedProducts([]); // unselect all
		} else {
			setSelectedProducts(products.map((p: any) => p.id));
		}
	};

	const handleAddToCollection = async () => {
		try {
			const res = await trigger({
				path: `/collections/${selectedCollection}/products`,
				body: { productIds: selectedProducts },
			}).unwrap();
			console.log('Updated Collection:', res);
		} catch (err) {
			console.error(err);
		}
	};

	// ✅ Sorting state
	const [sortOrder, setSortOrder] = useState<'none' | 'latest' | 'oldest'>('latest');

	// ✅ Sort function
	const sorting = () => {
		setSortOrder(prev => (prev === 'latest' ? 'oldest' : 'latest'));
	};

	// derive displayed products from incoming prop + sortOrder
	const displayedProducts = useMemo(() => {
		if (!products || products.length === 0) return [];

		if (sortOrder === 'none') return products;

		// sort by updatedAt
		return [...products].sort((a: any, b: any) => {
			const ta = Date.parse(a?.updatedAt || '') || 0;
			const tb = Date.parse(b?.updatedAt || '') || 0;
			return sortOrder === 'latest' ? tb - ta : ta - tb;
		});
	}, [products, sortOrder]);

	return (
		<div className='mx-auto'>
			{/* ✅ Desktop / Tablet Table View */}
			<div className='hidden md:block bg-box rounded-2xl shadow p-4'>
				{/* Top Controls */}
				<div className='flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4 gap-3'>
					{/* Left controls */}
					<div className='flex flex-wrap gap-2 items-center'>
						<button className='border-2 bg-[#f0f0ef] border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-black font-medium cursor-pointer'>
							All Products
						</button>

						<button onClick={sorting} className='border-2 bg-box border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-black font-medium flex items-center gap-2 cursor-pointer'>
							<ArrowUpDown size={16} className='text-gray-600' />
							Sort
						</button>

						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
						<button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
					</div>

					{/* Right controls */}
					<div className='flex flex-wrap gap-2 md:gap-4 relative'>
						{selectedProducts.length > 0 && (
							<CollectionSelect
								collectionData={collectionData}
								selectedCollection={selectedCollection}
								setSelectedCollection={setSelectedCollection}
								onClick={handleAddToCollection}
							/>
						)}

						<BtnSecondary>
							<Download size={14} />
							Import
						</BtnSecondary>
						<button className='flex bg-white items-center gap-2 border-2 border-commonBorderColor px-2 md:px-3 py-1 rounded-md text-xs md:text-base text-black cursor-pointer'>
							<Upload size={14} />
							Export
						</button>
						<Link href={'/product-management/add-product'}>
							<button className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white px-3 md:px-4 py-1 md:py-2 rounded-md text-xs md:text-base flex items-center gap-2 cursor-pointer'>
								<Plus size={14} />
								Add Products
							</button>
						</Link>
					</div>
				</div>

				{/* border line */}
				<div className='border-b-2 border-gray-300 mb-6'></div>

				{/* Table */}
				<ProductTableUi
					toggleAll={toggleAll}
					selectedProducts={selectedProducts}
					products={displayedProducts}
					toggleProduct={toggleProduct}
					handleEdit={handleEdit}
					handleDelete={handleDelete}
					isLoading={isLoading}
				/>
			</div>

			{/* ✅ Mobile Card Layout */}
			<MobileLayout
				products={displayedProducts}
				handleDelete={handleDelete}
				handleEdit={handleEdit} />
		</div>
	);
};

export default ProductsTable;
