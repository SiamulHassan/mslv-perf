import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';

type Props = {
	totalItems: number;
	itemsPerPage: number;
	currentPage: number;
	onPageChange: (page: number) => void;
};

const ProductPagination: React.FC<Props> = ({
	totalItems,
	itemsPerPage,
	currentPage,
	onPageChange,
}) => {
	const totalPages = Math.ceil(totalItems / itemsPerPage);

	if (totalPages <= 1) return null;

	// Generate page numbers dynamically
	const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

	return (
		<div className="flex flex-col md:flex-row justify-between items-center mt-4 gap-3">
			<p className="text-xs md:text-sm text-primaryTextColor font-medium">
				Showing {currentPage} of {totalPages}
			</p>

			<div className="flex items-center gap-1 md:gap-2">
				{/* Prev button */}
				<button
					disabled={currentPage === 1}
					onClick={() => onPageChange(currentPage - 1)}
					className="border-2 border-commonBorderColor px-2 md:px-3 py-1 rounded-md text-xs md:text-sm hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
				>
					<ChevronLeft size={16} className="text-gray-600" />
				</button>

				{/* Page numbers */}
				{pageNumbers.map((num) => (
					<button
						key={num}
						onClick={() => onPageChange(num)}
						className={`px-2 md:px-3 py-1 rounded-md text-xs md:text-sm cursor-pointer ${
							currentPage === num
								? 'bg-insetBgColor text-white'
								: 'text-gray-600 hover:bg-gray-200'
						}`}
					>
						{num}
					</button>
				))}

				{/* Next button */}
				<button
					disabled={currentPage === totalPages}
					onClick={() => onPageChange(currentPage + 1)}
					className="border-2 border-commonBorderColor px-2 md:px-3 py-1 rounded-md text-xs md:text-sm hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
				>
					<ChevronRight size={16} className="text-gray-600" />
				</button>
			</div>
		</div>
	);
};

export default ProductPagination;
