// components/Pagination.tsx
import { FC } from 'react';
import { ChevronLeft, ChevronRight, Dot } from 'lucide-react'; // or use any icon lib
import { Flex, PrimaryText } from './index';

interface PaginationProps {
	currentPage: number;
	totalPages: number;
}

const Pagination: FC<PaginationProps> = ({ currentPage, totalPages }) => {
	return (
		<div className='flex items-center justify-center space-x-2'>
			{/* Prev Button */}
			<button
				className='w-8 h-8 flex items-center justify-center rounded-full bg-paginationBg hover:bg-gray-300 disabled:opacity-40 cursor-pointer'
				disabled={currentPage === 1}
			>
				<ChevronLeft size={18} className='text-textGray' />
			</button>

			{/* Page Numbers */}
			{[1, 2, 3, 4].map(page => (
				<button
					key={page}
					className={`w-6 h-6 flex items-center justify-center rounded-full cursor-pointer ${
						page === currentPage
							? 'bg-black'
							: 'bg-paginationBg hover:bg-gray-300'
					}`}
				>
					<PrimaryText
						className={`text-[12px] ${
							page === currentPage ? 'text-white' : 'text-primaryText'
						}`}
					>
						{page}
					</PrimaryText>
				</button>
			))}

			{/* Dots */}
			<Flex className='gap-[1px] text-gray-500'>
				<Dot />
				<Dot />
				<Dot />
				<Dot />
			</Flex>

			{/* Last Page */}
			<button className='w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 cursor-pointer'>
				<PrimaryText className='font-normal text-primaryText'>
					{totalPages}
				</PrimaryText>
			</button>

			{/* Next Button */}
			<button
				className='w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-40 cursor-pointer'
				disabled={currentPage === totalPages}
			>
				<ChevronRight size={16} />
			</button>
		</div>
	);
};

export default Pagination;
