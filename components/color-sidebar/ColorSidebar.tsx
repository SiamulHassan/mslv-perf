// Updated ColorSidebar component with API integration
'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { Flex } from '../reusables';
import { ChevronDown, Minus } from 'lucide-react';
import { useGetAllQuery } from '@/store/services/commonApi';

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
	currentPage?: number;
	totalPages?: number;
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
	selectedFilters,
	setSelectedFilters,
	priceRange,
	setPriceRange,
	isLoading,
	setIsLoading,
	products,
	setProducts,
	totalProducts,
	setTotalProducts,
	filters = {},
}: any) => {
	// const [currentPage, setCurrentPage] = useState(1);
	// const [totalPages, setTotalPages] = useState(0);
	// API call function
	// console.log('filtered products api clll state::', products);
	const fetchFilteredProducts = async (page: number = 1) => {
		if (isLoading) return;
		setIsLoading(true);
		try {
			const params = new URLSearchParams();
			params.append('page', page.toString());
			params.append('limit', '50'); // Adjust as needed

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
			// ✅ Append filters object dynamically
			Object?.entries(filters)?.forEach(([key, value]) => {
				if (value !== undefined && value !== null) {
					params.append(key, String(value));
				}
			});
			// console.log(
			// 	'api filter:',
			// 	`${process.env.NEXT_PUBLIC_BACKEND}/products?${params.toString()}`
			// );
			const response = await fetch(
				`${process.env.NEXT_PUBLIC_BACKEND}/products?${params.toString()}`
			);
			const data: FilterResponse = await response.json();
			// console.log('filtered products api clll before state::', data);
			// if (data.success) {
			// 	setProducts(data.doc);
			// 	setTotalProducts(data.totalDocs);
			// 	// setCurrentPage(data.currentPage);
			// 	// setTotalPages(data.totalPages);

			// 	// Call callback if provided
			// 	if (onProductsUpdate) {
			// 		onProductsUpdate(data);
			// 	}
			// }
			if (data.success) {
				setProducts([...data.doc]); // ✅ force rerender
				setTotalProducts(data.totalDocs ?? data.doc?.length ?? 0);
				if (onProductsUpdate) onProductsUpdate(data);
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
		setSelectedFilters((prev: any) => {
			const current = prev[category] || [];
			const exists = current.includes(value);
			const updated = exists
				? current.filter((v: any) => v !== value)
				: [...current, value];
			return { ...prev, [category]: updated };
		});
	};

	const clearCategory = (category: string) => {
		setSelectedFilters((prev: any) => ({ ...prev, [category]: [] }));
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
				// currentPage,
				// totalPages,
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
	const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(
		null
	);

	const minLimit = 100;
	const maxLimit = 10000;

	// ✅ keep local state synced with context, but not during active typing
	useEffect(() => {
		if (!priceRange) return;
		setMinValue(parseInt(priceRange.min || '0'));
		setMaxValue(parseInt(priceRange.max || '9999999'));
	}, [priceRange.min, priceRange.max]);

	const debounceUpdate = (min: number, max: number) => {
		if (typingTimeout) clearTimeout(typingTimeout);
		const timeout = setTimeout(() => {
			updatePriceRange(min.toString(), max.toString());
		}, 600);
		setTypingTimeout(timeout);
	};

	const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = Math.min(parseInt(e.target.value || '0'), maxValue - 1);
		setMinValue(value);
		debounceUpdate(value, maxValue);
	};

	const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = Math.max(parseInt(e.target.value || '0'), minValue + 1);
		setMaxValue(value);
		debounceUpdate(minValue, value);
	};

	const getTrackStyle = () => {
		const minPercent = ((minValue - minLimit) / (maxLimit - minLimit)) * 100;
		const maxPercent = ((maxValue - minLimit) / (maxLimit - minLimit)) * 100;
		return { left: `${minPercent}%`, width: `${maxPercent - minPercent}%` };
	};

	// active filter count
	const activeFilterCount = Object.values(selectedFilters).reduce(
		(acc, filters) => acc + filters.length,
		0
	);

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
						className={`px-2 text-sm font-normal text-[#00000099] bg-[#00000033] hover:bg-[#00000055] transition-colors ${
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
					<div>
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
								onChange={handleMinChange}
								disabled={isLoading}
								className='text-center w-[60px] border border-[#00000044] text-sm rounded-sm disabled:opacity-50'
							/>
							-
							<input
								value={maxValue}
								type='number'
								min={minValue + 1}
								max={maxLimit}
								onChange={handleMaxChange}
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
	const colorsData = useGetAllQuery({ path: 'products/product-colors' });
	// console.log('colorsDat::::', colorsData)
	const [open, setOpen] = useState(true);
	const { selectedFilters, toggleFilter, isLoading } = useNavContext();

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
					{colorsData?.data?.map((colors: any) => {
						const isChecked = selected.includes(colors?.color);
						return (
							<label
								key={colors?.color}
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
										onChange={() => toggleFilter('COLOR', colors?.color)}
										disabled={isLoading}
										className='sr-only'
									/>
									<div
										className={`w-5 h-5 rounded-full outline-2 outline-offset-2 transition-all ${
											isChecked
												? 'outline outline-blue-500 scale-110'
												: 'outline-[#8b8b8b]'
										} flex items-center justify-center`}
										style={{ backgroundColor: colors?.color || 'red' }}
									>
										{isChecked && (
											<div className='w-2 h-2 bg-white rounded-full shadow-sm'></div>
										)}
									</div>
									{/* <div
										className={`w-5 h-5 rounded-full ${
											colors?.color ? colors?.color : 'bg-red-400'
										} outline-2 outline-offset-2 transition-all ${
											isChecked
												? 'outline outline-blue-500 scale-110'
												: 'outline-[#8b8b8b]'
										} flex items-center justify-center`}
									>
										{isChecked && (
											<div className='w-2 h-2 bg-white rounded-full shadow-sm'></div>
										)}
									</div> */}
								</div>
								<span
									className={`text-sm font-normal transition-colors ${
										isChecked ? 'text-blue-600 font-medium' : 'text-primaryText'
									}`}
								>
									{colors?.color?.toUpperCase()}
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
	const sizesData: any = useGetAllQuery({ path: 'products/product-sizes' });
	// console.log('sizes rsData:', sizesData);
	const [open, setOpen] = useState(true);
	const { selectedFilters, toggleFilter, isLoading } = useNavContext();

	// const sizeOptions = [
	// 	{ name: 'Extra Large (XL & XXL)', value: 'xl' },
	// 	{ name: 'Large (L)', value: 'L' },
	// 	{ name: 'Medium (M)', value: 'm' },
	// 	{ name: 'Small (S)', value: 's' },
	// ];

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
					{sizesData?.data?.map((sizes: any) => {
						const isChecked = selected.includes(sizes.size);
						return (
							<label
								key={sizes.size}
								className={`flex items-center gap-3 cursor-pointer transition-opacity ${
									isLoading
										? 'opacity-50 pointer-events-none'
										: 'hover:opacity-75'
								}`}
							>
								<input
									type='checkbox'
									checked={isChecked}
									onChange={() => toggleFilter('SIZE', sizes.size)}
									disabled={isLoading}
									className='w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500'
								/>
								<span
									className={`text-sm font-primaryFont font-normal transition-colors ${
										isChecked ? 'text-blue-600 font-medium' : 'text-primaryText'
									}`}
								>
									{sizes?.size?.toUpperCase()}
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
