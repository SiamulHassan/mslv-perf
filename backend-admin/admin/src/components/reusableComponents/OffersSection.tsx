'use client';
import { useEffect, useState } from "react";

type Props = {
	productForm: {
		coupons?: string;
		discount?: number;
		startDate?: string;
		endDate?: string;
	};
	setProductForm: React.Dispatch<React.SetStateAction<any>>;
}

export default function OffersSection({ productForm, setProductForm}: Props) {

	return (
		<div className='space-y-4'>
			<div>
				<label className='block text-primaryTextColor text-sm mb-1'>Coupons</label>
				<input
					type='text'
					value={productForm.coupons}
					onChange={(e) => setProductForm({ ...productForm, coupons: e.target.value })}
					className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
				/>
			</div>
			<div>
				<label className='block text-gray-700 text-sm mb-1'>Discount</label>
				<input
					type='number'
					value={productForm.discount}
					onChange={(e) => setProductForm({ ...productForm, discount: e.target.value })}
					className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
				/>
			</div>
			<div className='grid grid-cols-2 gap-2'>
				<div>
					<label className='block text-gray-700 text-sm mb-1'>Start Date</label>
					<input
						type='date'
						value={productForm.startDate}
						onChange={(e) => setProductForm({ ...productForm, startDate: e.target.value })}
						className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
					/>
				</div>
				<div>
					<label className='block text-gray-700 text-sm mb-1'>End Date</label>
					<input
						type='date'
						value={productForm.endDate}
						onChange={(e) => setProductForm({ ...productForm, endDate: e.target.value })}
						className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
					/>
				</div>
			</div>
		</div>
	);
}
