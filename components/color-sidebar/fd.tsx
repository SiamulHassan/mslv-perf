// Updated ColorSidebar component with API integration
'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { Flex } from '../reusables';
import { ChevronDown, Minus } from 'lucide-react';

// Add interface for API response
interface Product {
	id: string;
	name: string;
	price: number;
	color?: string;
	size?: string;
	stock?: number;
	description?: string;
	parent?: {
		id: string;
		name: string;
	};
	subcategories?: Array<{
		id: string;
		name: string;
	}>;
	collections?: Array<{
		id: string;
		name: string;
	}>;
}

interface FilterResponse {
	success: boolean;
	doc: Product[];
	docsInPage: number;
	totalDocs: number;
	currentPage: number;
	limit: number;
	totalPages: number;
	appliedFilters: any;
}

// Add CSS for dual range slider
const rangeSliderStyles = `
  .dual-range-container {
	position: relative;
	height: 4px;
	background: #e5e7eb;
	border-radius: 5px;
  }
  
  .dual-range-track {
	position: absolute;
	height: 4px;
	background: #48a9ec;
	border-radius: 5px;
  }
  
  .dual-range-input {
	position: absolute;
	width: 100%;
	height: 4px;
	background: none;
	pointer-events: none;
	-webkit-appearance: none;
	-moz-appearance: none;
  }
  
  .dual-range-input::-webkit-slider-thumb {
	pointer-events: all;
	width: 12px;
	height: 12px;
	border-radius: 50%;
	border: 0 none;
	background: #48a9ec;
	cursor: pointer;
	-webkit-appearance: none;
  }
  
  .dual-range-input::-moz-range-thumb {
	pointer-events: all;
	width: 12px;
	height: 12px;
	border-radius: 50%;
	border: 0 none;
	background: #48a9ec;
	cursor: pointer;
	-moz-appearance: none;
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
	const styleElement = document.createElement('style');
	styleElement.textContent = rangeSliderStyles;
	document.head.appendChild(styleElement);
}

type SidebarContextType = {
	selectedFilters: { [key: string]: string[] };
	toggleFilter: (category: string, value: string) => void;
	clearCategory: (category: string) => void;
	clearAll: () => void;
	priceRange: { min: string; max: string };
	updatePriceRange: (min: string, max: string) => void;
	applyFilters: () => void;
	isLoading: boolean;
	products: Product[];
	totalProducts: number;
	currentPage: number;
	totalPages: number;
};

const SidebarContext = createContext<SidebarContextType | null>(null);

export const useNavContext = () => {
	const context = useContext(SidebarContext);
	if (!context) throw new Error('useNavContext must be used within Sidebar');
	return context;
};

const ColorSidebar = ({
	children,
	isMobile = false,
	onProductsUpdate,
}: {
	children: React.ReactNode;
	isMobile?: boolean;
	onProductsUpdate?: (data: FilterResponse) => void;
}) => {
	const [selectedFilters, setSelectedFilters] = useState<{
		[key: string]: string[];
	}>({});
	const [priceRange, setPriceRange] = useState({ min: '349', max: '5549' });
	const [isLoading, setIsLoading] = useState(false);
	const [products, setProducts] = useState<Product[]>([]);
	const [totalProducts, setTotalProducts] = useState(0);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(0);
	// console.log('filtered products:', products);
	// API call function
	const fetchFilteredProducts = async (page: number = 1) => {
		setIsLoading(true);
		try {
			const params = new URLSearchParams();
			params.append('page', page.toString());
			params.append('limit', '12'); // Adjust as needed

			// Add price filters
			if (priceRange.min) params.append('minPrice', priceRange.min);
			if (priceRange.max) params.append('maxPrice', priceRange.max);

			// Add color filters
			if (selectedFilters.COLOR && selectedFilters.COLOR.length > 0) {
				params.append('colors', selectedFilters.COLOR.join(','));
			}

			// Add size filters
			if (selectedFilters.SIZE && selectedFilters.SIZE.length > 0) {
				params.append('sizes', selectedFilters.SIZE.join(','));
			}

			const response = await fetch(
				`${process.env.NEXT_PUBLIC_BACKEND}/products?${params.toString()}`
			);
			const data: FilterResponse = await response.json();

			if (data.success) {
				setProducts(data.doc);
				setTotalProducts(data.totalDocs);
				setCurrentPage(data.currentPage);
				setTotalPages(data.totalPages);

				// Call callback if provided
				if (onProductsUpdate) {
					onProductsUpdate(data);
				}
			}
		} catch (error) {
			console.error('Error fetching products:', error);
		} finally {
			setIsLoading(false);
		}
	};

	// Apply filters function
	const applyFilters = () => {
		// console.log('Applying filters:', {
		// 	selectedFilters,
		// 	priceRange,
		// });
		fetchFilteredProducts(1); // Reset to page 1 when applying filters
	};

	// Auto-apply filters when they change (optional - you might want manual apply)
	useEffect(() => {
		const timeoutId = setTimeout(() => {
			applyFilters();
		}, 500); // Debounce API calls

		return () => clearTimeout(timeoutId);
	}, [selectedFilters, priceRange]);

	// Initial load
	useEffect(() => {
		fetchFilteredProducts();
	}, []);

	const toggleFilter = (category: string, value: string) => {
		// console.log('Toggle filter:', category, value);
		setSelectedFilters(prev => {
			const current = prev[category] || [];
			const exists = current.includes(value);
			const updated = exists
				? current.filter(v => v !== value)
				: [...current, value];
			return { ...prev, [category]: updated };
		});
	};

	const clearCategory = (category: string) => {
		setSelectedFilters(prev => ({ ...prev, [category]: [] }));
	};

	const clearAll = () => {
		setSelectedFilters({});
		setPriceRange({ min: '349', max: '5549' });
	};

	const updatePriceRange = (min: string, max: string) => {
		setPriceRange({ min, max });
	};

	return (
		<SidebarContext.Provider
			value={{
				selectedFilters,
				toggleFilter,
				clearCategory,
				clearAll,
				priceRange,
				updatePriceRange,
				applyFilters,
				isLoading,
				products,
				totalProducts,
				currentPage,
				totalPages,
			}}
		>
			<div
				className={`${
					isMobile
						? 'p-6'
						: 'border-r border-subHeader w-full lg:max-w-[300px] h-full'
				}`}
			>
				{children}
			</div>
		</SidebarContext.Provider>
	);
};

// Updated PriceRangeDisplay with better integration
const PriceRangeDisplay = () => {
	const { priceRange, updatePriceRange, selectedFilters, clearAll, isLoading } =
		useNavContext();
	const [open, setOpen] = useState(true);
	const [minValue, setMinValue] = useState(349);
	const [maxValue, setMaxValue] = useState(5549);

	const minLimit = 100;
	const maxLimit = 10000;

	// Sync local state with context
	useEffect(() => {
		setMinValue(parseInt(priceRange.min));
		setMaxValue(parseInt(priceRange.max));
	}, [priceRange]);

	const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = Math.min(parseInt(e.target.value), maxValue - 1);
		setMinValue(value);
		updatePriceRange(value.toString(), maxValue.toString());
	};

	const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = Math.max(parseInt(e.target.value), minValue + 1);
		setMaxValue(value);
		updatePriceRange(minValue.toString(), value.toString());
	};

	// Calculate active filter count
	const activeFilterCount = Object.values(selectedFilters).reduce(
		(acc, filters) => acc + filters.length,
		0
	);

	const getTrackStyle = () => {
		const minPercent = ((minValue - minLimit) / (maxLimit - minLimit)) * 100;
		const maxPercent = ((maxValue - minLimit) / (maxLimit - minLimit)) * 100;
		return {
			left: `${minPercent}%`,
			width: `${maxPercent - minPercent}%`,
		};
	};

	return (
		<>
			<div className='border-b border-subHeader w-[95%] font-primaryFont'>
				<Flex className='items-center justify-between gap-2 pt-2 pb-4 font-primary text-xl font-semibold text-categroyMenu tracking-wide'>
					<div className='flex items-center gap-2'>
						Filter
						{activeFilterCount > 0 && (
							<span className='bg-blue-500 text-white text-xs px-2 py-1 rounded-full'>
								{activeFilterCount}
							</span>
						)}
						{isLoading && (
							<div className='w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin'></div>
						)}
					</div>
					<button
						onClick={clearAll}
						disabled={isLoading}
						className={`px-2 text-sm font-normal text-[#00000099] bg-[#00000033] cursor-pointer hover:bg-[#00000055] transition-colors ${
							isLoading ? 'opacity-50 cursor-not-allowed' : ''
						}`}
					>
						Reset
					</button>
				</Flex>
			</div>

			{/* Price Range Section */}
			<div className='border-b pt-6 border-subHeader w-[95%]'>
				<div className='flex justify-between items-center'>
					<h3 className='font-medium text-[18px]'>Price</h3>
					<button onClick={() => setOpen(!open)}>
						{open ? <Minus size={16} /> : <ChevronDown size={16} />}
					</button>
				</div>

				{open && (
					<div className=''>
						<div className='dual-range-container my-[10px]'>
							<div className='dual-range-track' style={getTrackStyle()}></div>
							<input
								type='range'
								min={minLimit}
								max={maxLimit}
								value={minValue}
								onChange={handleMinChange}
								className='dual-range-input'
								disabled={isLoading}
							/>
							<input
								type='range'
								min={minLimit}
								max={maxLimit}
								value={maxValue}
								onChange={handleMaxChange}
								className='dual-range-input'
								disabled={isLoading}
							/>
						</div>

						<Flex className='items-center gap-2 pt-2 pb-4 font-primary text-[14px] lg:text-base text-categroyMenu font-normal tracking-wide'>
							Price:
							<input
								value={minValue}
								type='number'
								min={minLimit}
								max={maxValue - 1}
								onChange={e => {
									const value = Math.min(Number(e.target.value), maxValue - 1);
									setMinValue(value);
									updatePriceRange(value.toString(), maxValue.toString());
								}}
								disabled={isLoading}
								className='text-center w-[60px] border border-[#00000044] text-sm rounded-sm disabled:opacity-50'
							/>
							-
							<input
								value={maxValue}
								type='number'
								min={minValue + 1}
								max={maxLimit}
								onChange={e => {
									const value = Math.max(Number(e.target.value), minValue + 1);
									setMaxValue(value);
									updatePriceRange(minValue.toString(), value.toString());
								}}
								disabled={isLoading}
								className='text-center w-[60px] border border-[#00000044] text-sm rounded-sm disabled:opacity-50'
							/>
						</Flex>
					</div>
				)}
			</div>
		</>
	);
};

// Updated ColorFilter with better visual feedback
const ColorFilter = () => {
	const [open, setOpen] = useState(true);
	const { selectedFilters, toggleFilter, isLoading } = useNavContext();

	const colorOptions = [
		{ name: 'Black', value: 'black', color: 'bg-black' },
		{ name: 'Blue', value: 'blue', color: 'bg-blue-500' },
		{ name: 'Green', value: 'green', color: 'bg-green-500' },
		{ name: 'Yellow', value: 'yellow', color: 'bg-yellow-400' },
		{ name: 'Indigo', value: 'indigo', color: 'bg-indigo-600' },
		{ name: 'Light-Blue', value: 'light-blue', color: 'bg-blue-300' },
		{ name: 'Red', value: 'red', color: 'bg-red-500' },
	];

	const selected = selectedFilters['COLOR'] || [];

	return (
		<div className='py-4 w-[95%]'>
			<div className='flex justify-between items-center pb-4'>
				<h3 className='font-medium text-base'>
					Color{' '}
					{selected.length > 0 && (
						<span className='text-blue-500 text-sm'>({selected.length})</span>
					)}
				</h3>
				<button onClick={() => setOpen(!open)}>
					{open ? <Minus size={16} /> : <ChevronDown size={16} />}
				</button>
			</div>

			{open && (
				<div className='space-y-3'>
					{colorOptions.map(color => {
						const isChecked = selected.includes(color.value);
						return (
							<label
								key={color.value}
								className={`flex items-center gap-4 cursor-pointer transition-opacity ${
									isLoading
										? 'opacity-50 pointer-events-none'
										: 'hover:opacity-75'
								}`}
							>
								<div className='relative'>
									<input
										type='checkbox'
										checked={isChecked}
										onChange={() => toggleFilter('COLOR', color.value)}
										disabled={isLoading}
										className='sr-only'
									/>
									<div
										className={`w-5 h-5 rounded-full ${
											color.color
										} outline-2 outline-offset-2 transition-all ${
											isChecked
												? 'outline outline-blue-500 scale-110'
												: 'outline-[#8b8b8b]'
										} flex items-center justify-center`}
									>
										{isChecked && (
											<div className='w-2 h-2 bg-white rounded-full shadow-sm'></div>
										)}
									</div>
								</div>
								<span
									className={`text-sm font-normal transition-colors ${
										isChecked ? 'text-blue-600 font-medium' : 'text-primaryText'
									}`}
								>
									{color.name}
								</span>
							</label>
						);
					})}
				</div>
			)}
		</div>
	);
};

// Keep existing SizeFilter component with similar updates...
const SizeFilter = () => {
	const [open, setOpen] = useState(true);
	const { selectedFilters, toggleFilter, isLoading } = useNavContext();

	const sizeOptions = [
		{ name: 'Extra Large (XL & XXL)', value: 'xl' },
		{ name: 'Large (L)', value: 'L' },
		{ name: 'Medium (M)', value: 'm' },
		{ name: 'Small (S)', value: 's' },
	];

	const selected = selectedFilters['SIZE'] || [];

	return (
		<div className='py-4 border-b border-subHeader w-[95%]'>
			<div className='flex justify-between items-center pb-4'>
				<h3 className='font-medium text-base'>
					Sizes{' '}
					{selected.length > 0 && (
						<span className='text-blue-500 text-sm'>({selected.length})</span>
					)}
				</h3>
				<button onClick={() => setOpen(!open)}>
					{open ? <Minus size={16} /> : <ChevronDown size={16} />}
				</button>
			</div>

			{open && (
				<div className='space-y-3'>
					{sizeOptions.map(size => {
						const isChecked = selected.includes(size.value);
						return (
							<label
								key={size.value}
								className={`flex items-center gap-3 cursor-pointer transition-opacity ${
									isLoading
										? 'opacity-50 pointer-events-none'
										: 'hover:opacity-75'
								}`}
							>
								<input
									type='checkbox'
									checked={isChecked}
									onChange={() => toggleFilter('SIZE', size.value)}
									disabled={isLoading}
									className='w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500'
								/>
								<span
									className={`text-sm font-primaryFont font-normal transition-colors ${
										isChecked ? 'text-blue-600 font-medium' : 'text-primaryText'
									}`}
								>
									{size.name}
								</span>
							</label>
						);
					})}
				</div>
			)}
		</div>
	);
};

// Export everything
ColorSidebar.PriceRangeDisplay = PriceRangeDisplay;
ColorSidebar.ColorFilter = ColorFilter;
ColorSidebar.SizeFilter = SizeFilter;

export default ColorSidebar;


/////// v1 if above v1 changes
// 'use client';
// import React, { createContext, useContext, useState } from 'react';
// import { Flex, PrimaryText } from '../reusables';
// import { ChevronDown, ChevronUp, X, Minus } from 'lucide-react';

// // Add CSS for dual range slider
// const rangeSliderStyles = `
//   .dual-range-container {
// 	position: relative;
// 	height: 4px;
// 	background: #e5e7eb;
// 	border-radius: 5px;
//   }
  
//   .dual-range-track {
// 	position: absolute;
// 	height: 4px;
// 	background: #48a9ec;
// 	border-radius: 5px;
//   }
  
//   .dual-range-input {
// 	position: absolute;
// 	width: 100%;
// 	height: 4px;
// 	background: none;
// 	pointer-events: none;
// 	-webkit-appearance: none;
// 	-moz-appearance: none;
//   }
  
//   .dual-range-input::-webkit-slider-thumb {
// 	pointer-events: all;
// 	width: 12px;
// 	height: 12px;
// 	border-radius: 50%;
// 	border: 0 none;
// 	background: #48a9ec;
// 	cursor: pointer;
// 	-webkit-appearance: none;
//   }
  
//   .dual-range-input::-moz-range-thumb {
// 	pointer-events: all;
// 	width: 12px;
// 	height: 12px;
// 	border-radius: 50%;
// 	border: 0 none;
// 	background: #48a9ec;
// 	cursor: pointer;
// 	-moz-appearance: none;
//   }
// `;

// // Inject styles
// if (typeof document !== 'undefined') {
// 	const styleElement = document.createElement('style');
// 	styleElement.textContent = rangeSliderStyles;
// 	document.head.appendChild(styleElement);
// }

// type SidebarContextType = {
// 	selectedFilters: { [key: string]: string[] };
// 	toggleFilter: (category: string, value: string) => void;
// 	clearCategory: (category: string) => void;
// 	clearAll: () => void;
// 	priceRange: { min: string; max: string };
// 	updatePriceRange: (min: string, max: string) => void;
// };

// const SidebarContext = createContext<SidebarContextType | null>(null);

// export const useNavContext = () => {
// 	const context = useContext(SidebarContext);
// 	if (!context) throw new Error('useNavContext must be used within Sidebar');
// 	return context;
// };

// const ColorSidebar = ({
// 	children,
// 	isMobile = false,
// }: {
// 	children: React.ReactNode;
// 	isMobile?: boolean;
// }) => {
// 	const [selectedFilters, setSelectedFilters] = useState<{
// 		[key: string]: string[];
// 	}>({});
// 	const [priceRange, setPriceRange] = useState({ min: '349', max: '5549' });

// 	const toggleFilter = (category: string, value: string) => {
// 		console.log('clicked', category, value);
// 		setSelectedFilters(prev => {
// 			const current = prev[category] || [];
// 			const exists = current.includes(value);
// 			const updated = exists
// 				? current.filter(v => v !== value)
// 				: [...current, value];
// 			return { ...prev, [category]: updated };
// 		});
// 	};

// 	const clearCategory = (category: string) => {
// 		setSelectedFilters(prev => ({ ...prev, [category]: [] }));
// 	};

// 	const clearAll = () => {
// 		setSelectedFilters({});
// 		setPriceRange({ min: '349', max: '5549' });
// 	};

// 	const updatePriceRange = (min: string, max: string) => {
// 		setPriceRange({ min, max });
// 	};

// 	return (
// 		<SidebarContext.Provider
// 			value={{
// 				selectedFilters,
// 				toggleFilter,
// 				clearCategory,
// 				clearAll,
// 				priceRange,
// 				updatePriceRange,
// 			}}
// 		>
// 			<div
// 				className={`${isMobile
// 					? 'p-6'
// 					: 'border-r border-subHeader w-full lg:max-w-[300px] h-full'
// 					}`}
// 			>
// 				{children}
// 			</div>
// 		</SidebarContext.Provider>
// 	);
// };

// // Price Range Display Component
// const PriceRangeDisplay = () => {
// 	const { priceRange, updatePriceRange, selectedFilters } = useNavContext();
// 	const [open, setOpen] = useState(true);
// 	const [minValue, setMinValue] = useState(349);
// 	const [maxValue, setMaxValue] = useState(5549);

// 	const minLimit = 100;
// 	const maxLimit = 10000;

// 	const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// 		const value = Math.min(parseInt(e.target.value), maxValue - 1);
// 		setMinValue(value);
// 		updatePriceRange(value.toString(), maxValue.toString());
// 	};

// 	const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// 		const value = Math.max(parseInt(e.target.value), minValue + 1);
// 		setMaxValue(value);
// 		updatePriceRange(minValue.toString(), value.toString());
// 	};

// 	// ========== fillter all function ==========
// 	const handleFilterAll = () => {
// 		console.log('Apply all filters:', {
// 			selectedFilters,
// 			priceRange: { min: minValue, max: maxValue },
// 		});
// 	};

// 	// Calculate the position and width of the active range
// 	const getTrackStyle = () => {
// 		const minPercent = ((minValue - minLimit) / (maxLimit - minLimit)) * 100;
// 		const maxPercent = ((maxValue - minLimit) / (maxLimit - minLimit)) * 100;
// 		return {
// 			left: `${minPercent}%`,
// 			width: `${maxPercent - minPercent}%`,
// 		};
// 	};

// 	return (
// 		<>
// 			<div className='border-b border-subHeader w-[95%] font-primaryFont'>
// 				<Flex className='items-center justify-between gap-2 pt-2 pb-4 font-primary text-xl font-semibold  text-categroyMenu tracking-wide'>
// 					Filter
// 					<button onClick={handleFilterAll} className='px-2 text-sm font-normal text-[#00000099] bg-[#00000033] cursor-pointer'>Reset</button>
// 				</Flex>
// 			</div>
// 			<div className='border-b pt-6 border-subHeader w-[95%]'>
// 				<div className='flex justify-between items-center'>
// 					<h3 className='font-medium text-[18px]'>Price</h3>
// 					<button onClick={() => setOpen(!open)}>
// 						{open ? <Minus size={16} /> : <ChevronDown size={16} />}
// 					</button>
// 				</div>

// 				{open && (
// 					<div className=''>
// 						{/* Dual Range Slider */}
// 						<div className='dual-range-container my-[10px]'>
// 							{/* Active track */}
// 							<div className='dual-range-track' style={getTrackStyle()}></div>

// 							{/* Min range input */}
// 							<input
// 								type='range'
// 								min={minLimit}
// 								max={maxLimit}
// 								value={minValue}
// 								onChange={handleMinChange}
// 								className='dual-range-input'
// 							/>

// 							{/* Max range input */}
// 							<input
// 								type='range'
// 								min={minLimit}
// 								max={maxLimit}
// 								value={maxValue}
// 								onChange={handleMaxChange}
// 								className='dual-range-input'
// 							/>
// 						</div>

// 						{/* Price Display and Filter Button */}
// 						<Flex className='items-center gap-2 pt-2 pb-4 font-primary text-[14px] lg:text-base text-categroyMenu font-normal tracking-wide'>
// 							Price:
// 							<input
// 								value={minValue}
// 								type="number"
// 								onChange={(e) => setMinValue(Number(e.target.value))}
// 								className='text-center w-[60px] border border-[#00000044] text-sm rounded-sm' />
// 							-
// 							<input
// 								value={maxValue}
// 								type="number"
// 								onChange={(e) => setMaxValue(Number(e.target.value))}
// 								className='text-center w-[60px] border border-[#00000044] text-sm rounded-sm' />
// 						</Flex>
// 					</div>
// 				)}
// 			</div>
// 		</>
// 	);
// };

// // Size Filter Component
// const SizeFilter = () => {
// 	const [open, setOpen] = useState(true);
// 	const { selectedFilters, toggleFilter } = useNavContext();

// 	const sizeOptions = [
// 		{ name: 'Extra Large (XL & XXL)', value: 'xl-xxl' },
// 		{ name: 'Large (L)', value: 'large' },
// 		{ name: 'Medium (M)', value: 'medium' },
// 		{ name: 'Small (S)', value: 'small' },
// 	];

// 	const selected = selectedFilters['SIZE'] || [];

// 	return (
// 		<div className='py-4 border-b border-subHeader w-[95%]'>
// 			<div className='flex justify-between items-center pb-4'>
// 				<h3 className='font-medium text-base'>Sizes</h3>
// 				<button onClick={() => setOpen(!open)}>
// 					{open ? <Minus size={16} /> : <ChevronDown size={16} />}
// 				</button>
// 			</div>

// 			{open && (
// 				<div className='space-y-3'>
// 					{sizeOptions.map(size => {
// 						const isChecked = selected.includes(size.value);
// 						return (
// 							<label
// 								key={size.value}
// 								className='flex items-center gap-3 cursor-pointer'
// 							>
// 								<input
// 									type='checkbox'
// 									checked={isChecked}
// 									onChange={() => toggleFilter('SIZE', size.value)}
// 									className='w-4 h-4 rounded border-gray-300'
// 								/>
// 								<span className='text-sm text-primaryText font-primaryFont font-normal'>
// 									{size.name}
// 								</span>
// 							</label>
// 						);
// 					})}
// 				</div>
// 			)}
// 		</div>
// 	);
// };

// // Color Filter Component
// const ColorFilter = () => {
// 	const [open, setOpen] = useState(true);
// 	const { selectedFilters, toggleFilter } = useNavContext();

// 	const colorOptions = [
// 		{ name: 'Black', value: 'black', color: 'bg-black' },
// 		{ name: 'Blue', value: 'blue', color: 'bg-blue-500' },
// 		{ name: 'Green', value: 'green', color: 'bg-green-500' },
// 		{ name: 'Yellow', value: 'yellow', color: 'bg-yellow-400' },
// 		{ name: 'Indigo', value: 'indigo', color: 'bg-indigo-600' },
// 		{ name: 'Light-Blue', value: 'light-blue', color: 'bg-blue-300' },
// 		{ name: 'Red', value: 'red', color: 'bg-red-500' },
// 	];

// 	const selected = selectedFilters['COLOR'] || [];

// 	return (
// 		<div className='py-4 w-[95%]'>
// 			<div className='flex justify-between items-center pb-4'>
// 				<h3 className='font-medium text-base'>Color</h3>
// 				<button onClick={() => setOpen(!open)}>
// 					{open ? <Minus size={16} /> : <ChevronDown size={16} />}
// 				</button>
// 			</div>

// 			{open && (
// 				<div className='space-y-3'>
// 					{colorOptions.map(color => {
// 						const isChecked = selected.includes(color.value);
// 						return (
// 							<label
// 								key={color.value}
// 								className='flex items-center gap-4 cursor-pointer'
// 							>
// 								<div className='relative'>
// 									{/* Hidden checkbox */}
// 									<input
// 										type='checkbox'
// 										checked={isChecked}
// 										onChange={() => toggleFilter('COLOR', color.value)}
// 										className='sr-only'
// 									/>
// 									{/* Custom rounded checkbox with color */}
// 									<div
// 										className={`w-5 h-5 rounded-full ${color.color
// 											} outline-1 outline-offset-2 ${isChecked ? 'outline-black' : 'outline-[#8b8b8b]'
// 											} flex items-center justify-center`}
// 									>
// 										{/* {isChecked && (
// 											<div className='w-2 h-2 bg-white rounded-full'></div>
// 										)} */}
// 									</div>
// 								</div>
// 								<span className='text-sm text-primaryText font-normal'>
// 									{color.name}
// 								</span>
// 							</label>
// 						);
// 					})}
// 				</div>
// 			)}
// 		</div>
// 	);
// };

// // Updated MenuItems component (kept for backward compatibility)
// type MenuItemsProps = {
// 	title: string;
// 	data: { _id: string; name: string; quantity: number }[];
// 	defaultOpen?: boolean;
// 	showLimit?: number;
// 	colorMode?: boolean;
// };

// const MenuItems = ({
// 	title,
// 	data,
// 	defaultOpen = true,
// 	showLimit = 8,
// 	colorMode = false,
// }: MenuItemsProps) => {
// 	const [open, setOpen] = useState(defaultOpen);
// 	const [showMore, setShowMore] = useState(false);
// 	const { selectedFilters, toggleFilter } = useNavContext();

// 	const selected = selectedFilters[title] || [];
// 	const visibleData = showMore ? data : data.slice(0, showLimit);

// 	// Color mapping for color mode
// 	const getColorClass = (colorName: string) => {
// 		const colorMap: { [key: string]: string } = {
// 			black: 'bg-black',
// 			blue: 'bg-blue-500',
// 			green: 'bg-green-500',
// 			yellow: 'bg-yellow-400',
// 			indigo: 'bg-indigo-600',
// 			'light-blue': 'bg-blue-300',
// 			red: 'bg-red-500',
// 			seagreen: 'bg-emerald-600',
// 			crimson: 'bg-red-600',
// 			royalblue: 'bg-blue-700',
// 			goldenrod: 'bg-yellow-600',
// 			darkorchid: 'bg-purple-600',
// 			coral: 'bg-orange-400',
// 			forestgreen: 'bg-green-700',
// 			steelblue: 'bg-blue-600',
// 		};
// 		return colorMap[colorName.toLowerCase()] || 'bg-gray-400';
// 	};

// 	return (
// 		<div className='border-b border-gray-200'>
// 			<div className='flex justify-between items-center'>
// 				<h3 className='font-medium text-base'>{title}</h3>
// 				<button onClick={() => setOpen(!open)}>
// 					{open ? <Minus size={16} /> : <ChevronDown size={16} />}
// 				</button>
// 			</div>

// 			{open && (
// 				<div className='px-4 pb-3'>
// 					<div className='space-y-3'>
// 						{visibleData.map(item => {
// 							const isChecked = selected.includes(item.name);
// 							return (
// 								<label
// 									key={item._id}
// 									className='flex items-center gap-3 cursor-pointer'
// 								>
// 									{colorMode ? (
// 										<div className='relative'>
// 											<div
// 												className={`w-4 h-4 rounded-full ${getColorClass(
// 													item.name
// 												)} ${item.name.toLowerCase() === 'black'
// 													? 'border border-gray-300'
// 													: ''
// 													}`}
// 											></div>
// 											{isChecked && (
// 												<div className='absolute inset-0 flex items-center justify-center'>
// 													<div className='w-2 h-2 bg-white rounded-full'></div>
// 												</div>
// 											)}
// 										</div>
// 									) : (
// 										<input
// 											type='checkbox'
// 											checked={isChecked}
// 											onChange={() => toggleFilter(title, item.name)}
// 											className='w-4 h-4 rounded border-gray-300'
// 										/>
// 									)}
// 									<span className='text-sm text-gray-700'>
// 										{item.name} {item.quantity && `(${item.quantity})`}
// 									</span>
// 								</label>
// 							);
// 						})}
// 					</div>

// 					{data.length > showLimit && (
// 						<button
// 							onClick={() => setShowMore(!showMore)}
// 							className='mt-3 text-sm text-gray-500 hover:text-gray-700'
// 						>
// 							{showMore ? 'Show Less' : 'Show More'}
// 						</button>
// 					)}
// 				</div>
// 			)}
// 		</div>
// 	);
// };

// // Updated PriceFilter (kept for backward compatibility)
// const PriceFilter = () => {
// 	const [open, setOpen] = useState(true);
// 	const { priceRange, updatePriceRange } = useNavContext();

// 	const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// 		updatePriceRange(e.target.value, priceRange.max);
// 	};

// 	const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// 		updatePriceRange(priceRange.min, e.target.value);
// 	};

// 	return (
// 		<div className='border-b border-gray-200'>
// 			<div className='flex justify-between items-center px-4 py-3'>
// 				<h3 className='font-medium text-base'>Price</h3>
// 				<button onClick={() => setOpen(!open)}>
// 					{open ? <Minus size={16} /> : <ChevronDown size={16} />}
// 				</button>
// 			</div>

// 			{open && (
// 				<div className='px-4 pb-3'>
// 					<div className='text-sm text-gray-600 mb-2'>
// 						Price: ${priceRange.min} - ${priceRange.max}
// 					</div>
// 					<div className='flex gap-2'>
// 						<input
// 							type='number'
// 							placeholder='Min'
// 							value={priceRange.min}
// 							onChange={handleMinChange}
// 							className='flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500'
// 						/>
// 						<input
// 							type='number'
// 							placeholder='Max'
// 							value={priceRange.max}
// 							onChange={handleMaxChange}
// 							className='flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500'
// 						/>
// 					</div>
// 				</div>
// 			)}
// 		</div>
// 	);
// };

// ColorSidebar.MenuItems = MenuItems;
// ColorSidebar.PriceFilter = PriceFilter;
// ColorSidebar.SizeFilter = SizeFilter;
// ColorSidebar.ColorFilter = ColorFilter;
// ColorSidebar.PriceRangeDisplay = PriceRangeDisplay;

// export default ColorSidebar;

