import React, { useState } from 'react';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../table/index';
import { CheckSquare, Edit, Square, Trash2 } from 'lucide-react';
import ProductPagination from './ProductPagination';
import Skeleton from 'react-loading-skeleton';

type ProductTableUiProps = {
	toggleAll: () => void;
	products?: any[];
	selectedProducts?: string[];
	toggleProduct?: (id: string) => void;
	handleEdit?: (id: string) => void;
	handleDelete?: (id: string) => void;
	isLoading?: boolean;
};

const ProductTableUi = ({
	toggleAll,
	products = [],
	selectedProducts = [],
	toggleProduct,
	handleEdit,
	handleDelete,
	isLoading
}: ProductTableUiProps) => {
	// ✅ Pagination state
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 4;

	// Slice products based on currentPage
	const indexOfLast = currentPage * itemsPerPage;
	const indexOfFirst = indexOfLast - itemsPerPage;
	const currentProducts = products.slice(indexOfFirst, indexOfLast);

	return (
		<>
			<Table>
				<TableHead>
					<TableRow>
						{/* <TableHeader>Id</TableHeader> */}
						<TableHeader
							className="flex items-center gap-2 cursor-pointer"
							onClick={toggleAll}
						>
							{selectedProducts?.length === products?.length ? (
								<CheckSquare size={16} className="text-primaryTextColor" />
							) : (
								<Square size={16} className="text-gray-500" />
							)}
							All Products
						</TableHeader>
						<TableHeader>Category</TableHeader>
						<TableHeader>Sub Category</TableHeader>
						{/* <TableHeader>Collection</TableHeader> */}
						<TableHeader>QTY</TableHeader>
						<TableHeader>Price</TableHeader>
						<TableHeader>Date</TableHeader>
						<TableHeader>Modify</TableHeader>
					</TableRow>
				</TableHead>

				{
					isLoading ? (
						<Skeleton />
					) : (
						<TableBody>
							{currentProducts.map((product: any, i: number) => {
								const isSelected = selectedProducts?.includes(product.id);
								return (
									<TableRow key={product.id}>
										{/* <TableCell className='flex items-center gap-2'>
											<Square size={16} className='text-gray-400' />
											{product?.invoice}
										</TableCell> */}
										<TableCell
											className="flex items-center gap-2 cursor-pointer"
											onClick={() => toggleProduct?.(product.id)}
										>
											{isSelected ? (
												<CheckSquare size={16} className="text-primaryTextColor" />
											) : (
												<Square size={16} className="text-gray-500" />
											)}
											{product?.name}
										</TableCell>
										<TableCell>{product?.parent?.name}</TableCell>
										<TableCell>{product?.subcategories?.name || "N/A"}</TableCell>
										{/* <TableCell>{product?.collection?.name || "N/A"}</TableCell> */}
										<TableCell>{product?.producStock || "N/A"}</TableCell>
										<TableCell>{product?.regularPrice}</TableCell>
										<TableCell>{product?.createdAt?.slice(0, 10)}</TableCell>
										<TableCell className="flex gap-2 md:gap-3">
											<Edit
												onClick={() => handleEdit?.(product?.id)}
												size={14}
												className="text-editColor cursor-pointer"
											/>
											<Trash2
												onClick={() => handleDelete?.(product?.id)}
												size={14}
												className="text-cancelColor cursor-pointer"
											/>
										</TableCell>
									</TableRow>
								);
							})}
						</TableBody>
					)
				}
			</Table>

			{/* ✅ Pagination UI (only show if more than itemsPerPage) */}
			{products.length > itemsPerPage && (
				<div className="mt-6">
					<ProductPagination
						totalItems={products.length}
						itemsPerPage={itemsPerPage}
						currentPage={currentPage}
						onPageChange={setCurrentPage}
					/>
				</div>
			)}
		</>
	);
};

export default ProductTableUi;
