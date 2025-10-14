import React from 'react';
import {
	Square,
	ArrowUpDown,
	Edit,
	Trash2,
	Plus,
	Download,
	Upload,
} from 'lucide-react';
import Link from 'next/link';

const MobileLayout = ({ products, handleDelete, handleEdit }: any) => {
	return (
		<div className='md:hidden'>
			{/* Controls */}
			<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
				<div className='flex flex-wrap gap-2 items-center'>
					<button className='border-2 bg-box border-commonBorderColor px-3 py-1 rounded-md text-xs text-primaryTextColor font-medium cursor-pointer'>
						All Products
					</button>
					<button className='border-2 bg-box border-commonBorderColor px-3 py-1 rounded-md text-xs text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
						<ArrowUpDown size={14} className='text-gray-600' />
						Sort
					</button>
				</div>

				<div className='flex flex-wrap gap-2'>
					<button className='flex items-center bg-box gap-2 border-2 border-commonBorderColor px-2 py-1 rounded-md text-xs text-primaryTextColor cursor-pointer'>
						<Download size={12} />
						Import
					</button>
					<button className='flex bg-box items-center gap-2 border-2 border-commonBorderColor px-2 py-1 rounded-md text-xs text-primaryTextColor cursor-pointer'>
						<Upload size={12} />
						Export
					</button>
					<Link href={'/product-management/add-product'}>
						<button className='bg-commonBtnBg text-white px-3 py-1 rounded-md text-xs flex items-center gap-2 cursor-pointer'>
							<Plus size={12} />
							Add Product
						</button>
					</Link>
				</div>
			</div>

			{/* Cards */}
			<div className='grid grid-cols-1 gap-4'>
				{products?.map((product: any) => (
					<div key={product.id} className='bg-box rounded-2xl shadow p-4'>
						<div className='flex items-center justify-between border-b border-gray-100 pb-2 mb-3'>
							<span className='font-semibold text-primaryTextColor flex items-center gap-2'>
								<Square size={16} className='text-gray-400' />
								{product.name}
							</span>
							<div className='flex gap-2'>
								<Edit 
								size={14} 
								onClick={() => handleEdit?.(product?.id)}
								className='text-editColor cursor-pointer' />
								<Trash2
									size={14}
									onClick={() => handleDelete?.(product?.id)}
									className='text-cancelColor cursor-pointer' />
							</div>
						</div>

						<div className='grid grid-cols-2 gap-x-6 gap-y-3 text-sm'>
							<div>
								<p className='text-primaryTextColor font-semibold'>Category</p>
								<p className='text-gray-600'>{product?.parent?.name}</p>
							</div>
							<div>
								<p className='text-primaryTextColor font-semibold'>Sub Category</p>
								<p className='text-gray-600'>{product?.subcategories?.name || "N/A"}</p>
							</div>
							<div>
								<p className='text-primaryTextColor font-semibold'>QTY</p>
								<p className='text-gray-600'>{product?.productStock?.name || "N/A"}</p>
							</div>
							<div>
								<p className='text-primaryTextColor font-semibold'>Price</p>
								<p className='text-gray-600'>{product?.regularPrice}</p>
							</div>
							<div>
								<p className='text-primaryTextColor font-semibold'>Date</p>
								<p className='text-gray-600'>{product?.createdAt?.slice(0, 10)}</p>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default MobileLayout;
