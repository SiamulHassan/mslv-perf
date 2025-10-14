// app/components/product/ReviewsTab.tsx
'use client';

import { useEffect, useState } from 'react';
import {
	useCreateProductReviewMutation,
	useDeleteReviewMutation,
	useGetProductReviewsQuery,
} from '@/store/services/commonApi';
import { Bounce, toast } from 'react-toastify';

function Stars({
	value,
	onChange,
	readOnly = false,
}: {
	value: number;
	onChange?: (v: number) => void;
	readOnly?: boolean;
}) {
	return (
		<div className='flex gap-1'>
			{[1, 2, 3, 4, 5].map(n => (
				<button
					key={n}
					type='button'
					aria-label={`${n} star`}
					onClick={() => !readOnly && onChange?.(n)}
					className={`cursor-pointer text-xl ${
						n <= value ? 'text-yellow-500' : 'text-gray-400'
					}`}
				>
					★
				</button>
			))}
		</div>
	);
}

export default function ReviewsTab({ product }: { product: any }) {
	//
	const [id, setId] = useState('');
	// console.log('user id:::', id);
	const productId = product?.id;
	const { data, isLoading, isError } = useGetProductReviewsQuery(
		{ productId, page: 1, limit: 10 },
		{ skip: !productId }
	);
	const [createReview, { isLoading: isPosting }] =
		useCreateProductReviewMutation();
	const [deleteReview] = useDeleteReviewMutation();

	const [rating, setRating] = useState(5);
	const [title, setTitle] = useState('');
	const [comment, setComment] = useState('');

	const reviews = data?.data ?? [];

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!productId) return;
		try {
			await createReview({
				productId,
				rating,
				title,
				comment,
				userId: id,
			}).unwrap();
			setTitle('');
			setComment('');
			setRating(5);
			toast.success('Review submitted', { transition: Bounce });
		} catch (err: any) {
			toast.error(err?.data?.message || 'Failed to submit review', {
				transition: Bounce,
			});
		}
	};

	const onDelete = async (id: string) => {
		try {
			await deleteReview({ id, productId }).unwrap();
			toast.success('Review deleted', { transition: Bounce });
		} catch (err: any) {
			toast.error(err?.data?.message || 'Failed to delete', {
				transition: Bounce,
			});
		}
	};
	useEffect(() => {
		if (typeof window !== 'undefined') {
			const storedId = localStorage.getItem('id');
			if (storedId) {
				setId(storedId);
			}
		}
	}, []);
	return (
		<div className='space-y-6'>
			{/* Summary */}
			<div className='flex items-center gap-3'>
				<Stars value={Math.round(product?.ratingAverage ?? 0)} readOnly />
				<span className='text-sm text-gray-600'>
					{product?.ratingAverage?.toFixed?.(2) ?? '0.00'} (
					{product?.ratingCount ?? 0} reviews)
				</span>
			</div>

			{/* Create */}
			<form
				onSubmit={onSubmit}
				className='space-y-3 p-4 border border-subHeader rounded-sm'
			>
				<h4 className='font-semibold'>Write a review</h4>
				<div className='flex items-center gap-2'>
					<span className='text-sm text-gray-600'>Your rating:</span>
					<Stars value={rating} onChange={setRating} />
				</div>
				{/* <input
					value={title}
					onChange={e => setTitle(e.target.value)}
					placeholder='Title (optional)'
					className='w-full border rounded-sm px-3 py-2 text-sm'
				/> */}
				<textarea
					value={comment}
					onChange={e => setComment(e.target.value)}
					required
					placeholder='Share your experience...'
					className='w-full border border-subHeader rounded-sm px-3 py-2 text-sm min-h-[90px]'
				/>
				<button
					type='submit'
					disabled={isPosting}
					className='cursor-pointer px-4 py-2 rounded-sm bg-black text-white text-sm disabled:opacity-50'
				>
					{isPosting ? 'Posting...' : 'Submit review'}
				</button>
			</form>

			{/* List */}
			<div className='space-y-4'>
				{isLoading && (
					<div className='text-sm text-gray-500'>Loading reviews…</div>
				)}
				{isError && (
					<div className='text-sm text-red-500'>Failed to load reviews.</div>
				)}
				{!isLoading && reviews.length === 0 && (
					<div className='text-sm text-gray-500 italic'>No comments yet.</div>
				)}
				{reviews?.slice(0, 10)?.map((r: any) => (
					<div key={r.id} className='p-4 border border-subHeader rounded-sm'>
						<div className='flex items-center justify-between'>
							<div className='flex items-center gap-2'>
								<Stars value={r.rating} readOnly />
								<span className='text-xs text-gray-500'>
									by {r?.user?.name || 'Customer'} •{' '}
									{new Date(r.createdAt).toLocaleDateString()}
									{r.isEdited ? ' (edited)' : ''}
								</span>
							</div>
							{/* Show delete if current user owns (you may hide/show based on your auth) */}
							{/* <button onClick={() => onDelete(r.id)} className='text-xs text-red-600'>Delete</button> */}
						</div>
						{r.title && <div className='font-semibold mt-1'>{r.title}</div>}
						<p className='text-sm text-gray-700 mt-1 whitespace-pre-line'>
							{r.comment}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}
