'use client';
import React, { useEffect, useState } from 'react';
import { Camera, Save, User, Mail, Phone } from 'lucide-react';
import { Flex } from '../reusables';
import {
	useGetByIdQuery,
	useUpdateByIdMutation,
	useUserInfoQuery,
} from '@/store/services/commonApi';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

type Props = {
	id: any;
};

const ProfileInfo = ({ id }: Props) => {
	// console.log(id)
	const { data } = useUserInfoQuery(id);

	// console.log('user data:', data?.user?.roleId);
	const [trigger, result] = useUpdateByIdMutation();
	const router = useRouter();

	// Edit mode state
	const [isEditing, setIsEditing] = useState(false);
	const [editForm, setEditForm] = useState({
		name: '',
		email: '',
		phone: '',
		image: '',
	});

	useEffect(() => {
		if (data?.user) {
			setEditForm({
				name: data.user.name || '',
				email: data.user.email || '',
				phone: data.user.phone || '',
				image: data.user.image || '/locals/profile.webp',
			});
		}
	}, [data?.user]);
	const handleSave = async () => {
		setIsEditing(false);

		// ✅ Compute only changed fields
		const updates: Record<string, string> = {};
		if (editForm.name !== data?.user?.name) updates.name = editForm.name;
		if (editForm.email !== data?.user?.email) updates.email = editForm.email;
		if (editForm.phone !== data?.user?.phone) updates.phone = editForm.phone;

		// ✅ Only trigger update if something actually changed
		if (Object.keys(updates).length === 0) {
			toast.info('No changes to update');
			return;
		}

		await trigger({
			path: 'auth',
			id,
			body: updates,
			invalidate: ['User'],
		});
	};

	const handleCancel = () => {
		setEditForm({ ...data });
		setIsEditing(false);
	};

	const handleImageChange = (event: any) => {
		const file = event.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onload = e => {
				if (e.target) {
					setEditForm({ ...editForm, image: e.target.result as string });
				}
			};
			reader.readAsDataURL(file);
		}
	};

	const handleLogout = () => {
		localStorage.removeItem('token');
		localStorage.removeItem('id');
		localStorage.removeItem('cart');
		router.push('/login');
	};
	//
	useEffect(() => {
		if (result.isSuccess) {
			toast.success('Profile updated successfully');
		}
		if (result.isError) {
			toast.error('Unable to update profile');
		}
	}, [result]);
	return (
		<div className='bg-white rounded-xl shadow-lg p-8 mb-8'>
			<Flex className='flex items-center justify-between mb-6'>
				<h1 className='text-3xl font-bold text-gray-900'>Profile</h1>
				<Flex className='items-center gap-4'>
					{!isEditing ? (
						<button
							onClick={() => setIsEditing(true)}
							className='bg-black hover:bg-[#272727] duration-200 cursor-pointer text-white px-6 py-2 rounded-lg font-medium'
						>
							Edit Profile
						</button>
					) : (
						<div className='flex space-x-3'>
							<button
								onClick={handleSave}
								className='bg-black hover:bg-[#272727] duration-200 text-white px-6 py-2 rounded-lg font-medium  flex items-center cursor-pointer'
							>
								<Save className='w-4 h-4 mr-2' />
								Save
							</button>
							<button
								onClick={handleCancel}
								className='bg-transparent text-black hover:bg-black hover:text-white cursor-pointer px-6 py-2 rounded-lg font-medium '
							>
								Cancel
							</button>
						</div>
					)}
					<button
						onClick={handleLogout}
						className='bg-[#00000099] hover:bg-[#272727] duration-200 cursor-pointer text-white px-6 py-2 rounded-lg font-medium'
					>
						Log-out
					</button>
				</Flex>
			</Flex>

			<Flex className='flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8'>
				{/* Profile Image */}
				<div className='relative'>
					<img
						src={
							isEditing
								? editForm.image
								: data?.user?.image || '/locals/profile.webp'
						}
						alt='Profile'
						className='w-32 h-32 rounded-full object-cover border-4 border-gray-200'
					/>
					{/* {isEditing && (
            <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full cursor-pointer transition-colors">
              <Camera className="w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          )} */}
				</div>

				{/* Profile Info */}
				<Flex className='flex-col gap-5'>
					<div>
						<label className='block text-sm font-medium text-gray-700 mb-1'>
							<User className='w-4 h-4 inline mr-2' />
							Full Name
						</label>
						{isEditing ? (
							<input
								type='text'
								value={editForm.name}
								onChange={e =>
									setEditForm({ ...editForm, name: e.target.value })
								}
								className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							/>
						) : (
							<p className='text-lg font-semibold text-gray-900'>
								{data?.user?.name}
							</p>
						)}
					</div>

					<div>
						<label className='block text-sm font-medium text-gray-700 mb-1'>
							<Mail className='w-4 h-4 inline mr-2' />
							Email Address
						</label>
						{isEditing ? (
							<input
								type='email'
								value={editForm.email}
								onChange={e =>
									setEditForm({ ...editForm, email: e.target.value })
								}
								className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							/>
						) : (
							<p className='text-md text-gray-700'>{data?.user?.email}</p>
						)}
					</div>
					<div>
						<label className='block text-sm font-medium text-gray-700 mb-1'>
							<Phone className='w-4 h-4 inline mr-2' />
							Phone
						</label>
						{isEditing ? (
							<input
								type='text'
								value={editForm.phone}
								onChange={e =>
									setEditForm({ ...editForm, phone: e.target.value })
								}
								className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							/>
						) : (
							<p className='text-md text-gray-700'>{data?.user?.phone}</p>
						)}
					</div>
				</Flex>
			</Flex>
		</div>
	);
};

export default ProfileInfo;
