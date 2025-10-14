'use client';

import { FileMinus, ImageMinus, X } from 'lucide-react';
import { useEffect } from 'react';
import { LogoDark } from '../icons';

interface PrintInvoiceModalProps {
	isOpen: boolean;
	onClose: () => void;
	/** height of your navbar in px; default matches h-28 (7rem = 112px) */
	navHeightPx?: number;
}

export default function PrintInvoiceModal({
	isOpen,
	onClose,
	navHeightPx = 80,
}: PrintInvoiceModalProps) {
	// Prevent background scrolling when modal is open
	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = 'auto';
		}

		return () => {
			document.body.style.overflow = 'auto';
		};
	}, [isOpen]);

	if (!isOpen) return null;

	return (
		// Overlay covers entire screen but sits below navbar
		<div
			className='fixed inset-0 z-[60]'
			style={{ top: `${navHeightPx}px` }}
			role='dialog'
			aria-modal='true'
		>
			{/* Dim background */}
			<div className='absolute inset-0 top-0 bg-insetBgColor' />

			{/* Scrollable container */}
			<div
				className='relative z-10 flex items-start justify-center p-4 overflow-y-auto'
				style={{ height: `calc(100vh - ${navHeightPx}px)` }}
			>
				{/* Modal content with max height */}
				<div className='w-full max-w-7xl bg-box rounded-2xl shadow-xl p-4 md:p-6 my-auto'>
					{/* Close button row */}
					<div className='flex justify-end mb-4'>
						<button
							onClick={onClose}
							className='text-gray-500 hover:text-primaryTextColor'
						>
							<X size={22} />
						</button>
					</div>

					{/* Two-column cards (stack on small screens) */}
					<div className='flex flex-col md:flex-row justify-between  gap-4 '>
						{/* Left card — Print Invoice */}
						<div className='w-full  p-4 md:p-6 bg-box'>
							<h2 className='text-2xl font-bold text-primaryTextColor mb-4'>
								Print Invoice
							</h2>

							<div className='space-y-6'>
								<div className='border-2 p-4 md:p-6 rounded-2xl space-y-4 md:space-y-8'>
									<div>
										<label className='block text-sm font-medium text-primaryTextColor'>
											Full Name
										</label>
										<input
											type='text'
											className='w-full mt-1 px-4 py-2 rounded-lg border border-commonBorderColor text-sm text-primaryTextColor focus:outline-none'
										/>
									</div>
									<div>
										<label className='block text-sm font-medium text-primaryTextColor'>
											Mobile
										</label>
										<input
											type='text'
											className='w-full mt-1 px-4 py-2 rounded-lg border border-commonBorderColor text-sm text-primaryTextColor focus:outline-none'
										/>
									</div>
									<div>
										<label className='block text-sm font-medium text-primaryTextColor'>
											Address
										</label>
										<input
											type='text'
											className='w-full mt-1 px-4 py-2 rounded-lg border border-commonBorderColor text-sm text-primaryTextColor focus:outline-none'
										/>
									</div>
								</div>

								<div className='border-2 p-4 md:p-6 rounded-2xl space-y-4 md:space-y-8'>
									<div>
										<label className='block text-sm font-medium text-primaryTextColor'>
											Product
										</label>
										<input
											type='text'
											className='w-full mt-1 px-4 py-2 rounded-lg border border-commonBorderColor text-sm text-primaryTextColor focus:outline-none'
										/>
									</div>
									<div>
										<label className='block text-sm font-medium text-primaryTextColor'>
											QTY
										</label>
										<input
											type='number'
											className='w-full mt-1 px-4 py-2 rounded-lg border border-commonBorderColor text-sm text-primaryTextColor focus:outline-none'
										/>
									</div>
									<div>
										<label className='block text-sm font-medium text-primaryTextColor'>
											Price
										</label>
										<input
											type='text'
											className='w-full mt-1 px-4 py-2 rounded-lg border border-commonBorderColor text-sm text-primaryTextColor focus:outline-none'
										/>
									</div>
									<div>
										<label className='block text-sm font-medium text-primaryTextColor'>
											Date
										</label>
										<input
											type='date'
											className='w-full mt-1 px-4 py-2 rounded-lg border border-commonBorderColor text-sm text-primaryTextColor focus:outline-none'
										/>
									</div>
								</div>
							</div>
						</div>

						<div className='border-r-2 border-commonBorderColor'></div>

						{/* Right card — Preview */}
						<div className='w-full p-4 md:p-6 bg-box flex flex-col'>
							<div className='flex justify-between items-center mb-4'>
								<h3 className='text-2xl font-bold text-primaryTextColor'>Preview</h3>
								<div className='space-x-2 flex '>
									<button className='text-sm gap-x-1 flex items-center btn border cursor-pointer bg-[#f0f0ef] text-primaryTextColor font-semibold border-none px-3 py-1 rounded-lg hover:bg-gray-100'>
										<FileMinus size={16} /> PDF
									</button>
									<button className='text-sm flex items-center gap-x-1 text-gray-700  font-semibold border-commonBorderColor btn cursor-pointer border px-3 py-1 rounded-lg hover:bg-gray-100'>
										<ImageMinus size={16} />
										Print
									</button>
								</div>
							</div>
							<div className='border-b-2 mb-8'></div>

							<div className='bg-[#f0f0ef] rounded-xl p-4 md:p-6 text-sm text-primaryTextColor overflow-auto'>
								<div className='flex items-center justify-between mb-3'>
									<p className='font-medium text-lg'>INV2398-08-087</p>
									<p className='w-24'>
										<LogoDark></LogoDark>
									</p>
								</div>
								<div className='border-b-2 border-[#dedddc] mb-4'></div>

								<div className='grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7'>
									<div className='space-y-2'>
										<p className='text-gray-400 text-xs'>Date</p>
										<p className='font-semibold'>10 Jun 2025</p>
									</div>
									<div>
										<p className='text-gray-400 text-xs'>Mobile</p>
										<p className='font-semibold'>01 222 333 444</p>
									</div>
									<div className='space-y-2'>
										<p className='text-gray-400 text-xs'>Billed To</p>
										<p>John Smith</p>
										<p>john_s@gmail.com</p>
									</div>
									<div className='space-y-2'>
										<p className='text-gray-400 text-xs'>Address</p>
										<p className='break-words'>
											Chittagong, Halishar, Block-10, Road-5, House-3.
										</p>
									</div>
								</div>

								<div className='overflow-x-auto'>
									<table className='w-full text-left text-sm mb-6'>
										<thead className='bg-box text-primaryTextColor '>
											<tr className='rounded-2xl overflow-hidden '>
												<th className='px-5 py-3 text-left rounded-l-2xl'>
													Description
												</th>
												<th className='px-5 py-3 text-left'>QTY</th>
												<th className='px-5 py-3 text-left'>Unit Price</th>
												<th className='px-5 py-3 text-right rounded-r-2xl '>
													Amount
												</th>
											</tr>
										</thead>
										<tbody className='text-primaryTextColor'>
											<tr className='border-b border-[#dbdada] mt-3'>
												<td className='px-5 py-3 text-left rounded-l-2xl space-x-2'>
													<span>Summer 2K23 T-shirt</span>
												</td>
												<td className='px-5 py-3 text-left'>1</td>
												<td className='px-5 py-3 text-left'>449.00 TK</td>
												<td className='pt-5 py-3 text-right rounded-r-2xl pb-7 '>
													449.00 TK
												</td>
											</tr>
											<tr className='mt-3'>
												<td className='text-left rounded-l-2xl space-x-2'></td>
												<td className=' text-left'></td>
												<td className='py-2 text-left'>Subtotal</td>
												<td className='py-2 text-right rounded-r-2xl'>
													449.00 TK
												</td>
											</tr>
											<tr>
												<td className=' text-left'></td>
												<td className=' text-left'></td>
												<td className='py-2 text-left'>Discount -10%</td>
												<td className='py-2 text-right '>44.90 TK</td>
											</tr>
											<tr>
												<td className=' text-left rounded-l-2xl space-x-2'></td>
												<td className=' text-left'></td>
												<td className='py-2 text-left'>Total</td>
												<td className='py-2 text-right rounded-r-2xl '>
													404.10 TK
												</td>
											</tr>
											<tr>
												<td className=' text-left rounded-l-2xl space-x-2'></td>
												<td className=' text-left'></td>
												<td className='py-2 text-left'>Amount Due</td>
												<td className='py-2 text-right rounded-r-2xl'>
													404.10 TK
												</td>
											</tr>
										</tbody>
									</table>
								</div>

								<div>
									<p className='font-medium mb-2 text-primaryTextColor'>Notes</p>
									<ul className='list-disc list-inside text-primaryTextColor space-y-1'>
										<li>Lorem ipsum dolor sit amet.</li>
										<li>Aliquam tincidunt mauris.</li>
										<li>Vestibulum auctor dapibus neque.</li>
									</ul>
								</div>
							</div>
						</div>
					</div>

					{/* Footer buttons */}
					<div className='flex justify-end gap-3 mt-6'>
						<button
							onClick={onClose}
							className='px-6 py-2 rounded-full bg-commonBtnBg text-white hover:bg-commonBtnBgHover duration-200'
						>
							Save
						</button>
						<button
							onClick={onClose}
							className='px-6 py-2 rounded-full bg-gray-200 text-primaryTextColor hover:bg-gray-300'
						>
							Cancel
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
