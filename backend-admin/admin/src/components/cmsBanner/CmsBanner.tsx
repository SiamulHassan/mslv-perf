'use client';
import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Hash } from 'lucide-react';
import { CommonHeading, PermissionGurd } from '../reusableComponents';
import {
	useDeleteByIdMutation,
	useGetAllQuery,
} from '@/app/store/services/commonApi';
import BannerCreateModal from './BannerCreateModal';
import { Bounce, toast } from 'react-toastify';

const BannerAdminPanel = () => {
	const { data, isLoading } = useGetAllQuery({ path: 'home-banners' });

	const [deleteBannerMutation] = useDeleteByIdMutation();

	const [showModal, setShowModal] = useState(false);
	const [editBannerData, setEditBannerData] = useState();

	// Delete banner
	const deleteBanner = async (id: any) => {
		try {
			const res = await deleteBannerMutation({
				path: 'home-banners',
				id,
			}).unwrap();
			toast.success(`${res?.message}`, {
				position: 'top-right',
				autoClose: 1000,
				progress: undefined,
				theme: 'dark',
				transition: Bounce,
			});
		} catch (err) {
			console.error('Delete error:', err);
		}
	};

	return (
		<PermissionGurd permission={['cms']}>
			<section>
				<CommonHeading headName='Banner' />

				{/* Banners box */}
				<div className='bg-box rounded-lg shadow-sm my-10'>
					<div className='p-6 border-b border-commonBorderColor flex justify-between items-center'>
						<h2 className='text-lg font-semibold text-primaryTextColor'>
							All Banners ({data?.length})
						</h2>
						<button
							onClick={() => (setShowModal(true), setEditBannerData(null))}
							className='flex items-center gap-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white px-4 py-2 rounded-lg cursor-pointer'
						>
							<Plus size={20} />
							Add New Banner
						</button>
					</div>

					{isLoading ? (
						<div className='p-8 text-center'>
							<div className='animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto'></div>
							<p className='text-gray-500 mt-2'>Loading banners . . .</p>
						</div>
					) : data?.length < 1 ? (
						<div className='p-8 text-center'>
							<p className='text-gray-500'>
								No banners found. Create your first banner!
							</p>
						</div>
					) : (
						<div className='overflow-x-auto'>
							<table className='w-full'>
								<thead className='bg-gray-50'>
									<tr>
										<th className='text-left p-4 font-medium text-gray-900'>
											Preview
										</th>
										<th className='text-left p-4 font-medium text-gray-900'>
											Link
										</th>
										<th className='text-left p-4 font-medium text-gray-900'>
											Priority
										</th>
										<th className='text-left p-4 font-medium text-gray-900'>
											Actions
										</th>
									</tr>
								</thead>
								<tbody className='divide-y divide-commonBorderColor'>
									{data?.map((banner: any) => (
										<tr key={banner.id} className='hover:bg-gray-50'>
											<td className='p-4'>
												<div className='w-20 h-12 bg-gray-200 rounded overflow-hidden'>
													<img
														src={banner.image}
														alt='Banner preview'
														className='w-full h-full object-cover'
													/>
												</div>
											</td>
											<td className='p-4'>
												<div className='max-w-xs truncate text-sm text-gray-900'>
													{banner.link}
												</div>
											</td>
											<td className='p-4'>
												<span className='inline-flex items-center gap-1 px-2 py-1 text-primaryTextColor text-sm font-medium rounded-full'>
													<Hash size={12} />
													{banner.priority}
												</span>
											</td>
											<td className='p-4'>
												<div className='flex items-center gap-2'>
													<button
														onClick={() => (
															setShowModal(true), setEditBannerData(banner)
														)}
														className='p-2 text-editColor rounded-lg transition-colors cursor-pointer'
														title='Edit banner'
													>
														<Edit2 size={16} />
													</button>
													<button
														onClick={() => deleteBanner(banner.id)}
														className='p-2 text-cancelColor rounded-lg transition-colors cursor-pointer'
														title='Delete banner'
													>
														<Trash2 size={16} />
													</button>
												</div>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</div>

				{/* Modal */}
				{showModal && (
					<BannerCreateModal
						setShowModal={setShowModal}
						editBannerData={editBannerData}
					/>
				)}
			</section>
		</PermissionGurd>
	);
};

export default BannerAdminPanel;
