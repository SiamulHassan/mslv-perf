'use client';
import React, { useEffect, useState } from 'react';
import {
	Users,
	Plus,
	Edit,
	Eye,
	EyeOff,
	X,
} from 'lucide-react';
import {
	useGetAllQuery,
	useGetUsersQuery,
	usePostMutation,
	useUpdateByIdMutation,
} from '@/app/store/services/commonApi';
import { toast } from 'react-toastify';

const UserManagementComponent = () => {
	const [trigger, result] = usePostMutation();
	const [updateAdmin, updateAdminResult] = useUpdateByIdMutation();
	const { data: users } = useGetAllQuery({ path: 'admin' });
	const { data: adminRoles } = useGetAllQuery({ path: 'admin/roles' });
	console.log('admin users:::::', users);

	const [showForm, setShowForm] = useState(false);
	const [editingUser, setEditingUser] = useState(null);
	const [showPasswords, setShowPasswords] = useState({});

	const [userForm, setUserForm] = useState({
		name: '',
		email: '',
		phone: '',
		roleId: '',
		isActive: true,
		password: '',
	});

	const openForm = (user = null) => {
		if (user) {
			setEditingUser(user);
			console.log('edititng user', user);
			setUserForm({
				name: user.name,
				email: user.email,
				phone: user.phone,
				roleId: user.roleId,
				isActive: user.isActive,
				password: '',
			});
		} else {
			setEditingUser(null);
			setUserForm({
				name: '',
				email: '',
				phone: '',
				roleId: '',
				isActive: true,
				password: '',
			});
		}
		setShowForm(true);
	};

	const closeForm = () => {
		setShowForm(false);
		setEditingUser(null);
		setUserForm({
			name: '',
			email: '',
			phone: '',
			roleId: '',
			isActive: true,
			password: '',
		});
	};

	const handleSubmit = () => {
		if (editingUser) {
			console.log('update""""', userForm);
			updateAdmin({
				path: 'admin/update',
				id: editingUser?.id,
				body: userForm,
			});
		} else {
			// Add new user
			trigger({
				path: 'admin/register',
				body: userForm,
			});
		}
		closeForm();
	};

	// const deleteUser = userId => {
	// 	if (window.confirm('Are you sure you want to delete this user?')) {
	// 		// setUsers(users.filter(user => user.id !== userId));
	// 	}
	// };

	const togglePasswordVisibility = userId => {
		setShowPasswords(prev => ({
			...prev,
			[userId]: !prev[userId],
		}));
	};

	useEffect(() => {
		if (result.isSuccess) {
			toast.success('Admin created');
		}
		if (result.isError) {
			toast.error('Error creating admin');
		}
	}, [result]);
	useEffect(() => {
		if (updateAdminResult.isSuccess) {
			toast.success('Admin updated');
		}
		if (updateAdminResult.isError) {
			toast.error('Error updating admin');
		}
	}, [updateAdminResult]);

	return (
		<div className='max-w-7xl mx-auto'>
			{/* Header */}
			<div className='mb-8'>
				<div className='flex flex-col sm:flex-row justify-between sm:items-center gap-6 sm:gap-0'>
					<h1 className='text-3xl font-bold text-gray-900 flex items-center gap-3'>
						<Users />
						User Management
					</h1>
					{/* ///////////////////// Buttons  */}

					<button
						onClick={() => openForm()}
						className='bg-black hover:bg-[#252525] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all duration-200 cursor-pointer'
					>
						<Plus size={20} />
						Add Admin
					</button>
				</div>
			</div>

			{/* Users Table */}
			<div className='bg-white rounded-lg shadow-md overflow-hidden'>
				<div className='overflow-x-auto'>
					<table className='min-w-full divide-y divide-gray-200'>
						<thead className='bg-gray-50'>
							<tr>
								<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
									User
								</th>
								<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
									Status
								</th>
								<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
									Role
								</th>

								<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
									Actions
								</th>
							</tr>
						</thead>
						<tbody className='bg-white divide-y divide-gray-200'>
							{users?.admins?.map(user => (
								<tr
									key={user.id}
									className='hover:bg-gray-50 transition-colors'
								>
									<td className='px-6 py-4 whitespace-nowrap'>
										<div className='flex items-center'>
											<div className='flex-shrink-0 h-10 w-10'>
												<div className='h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold'>
													{user.name
														.split(' ')
														.map(n => n[0])
														.join('')
														.toUpperCase()}
												</div>
											</div>
										</div>
									</td>

									<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
										{user.isActive === true ? 'Active' : 'Inactive'}
									</td>
									<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
										{user?.role?.name}
									</td>

									<td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
										<div className='flex items-center gap-2'>
											<button
												onClick={() => openForm(user)}
												className='text-blue-600 hover:text-blue-900 p-1 rounded transition-colors'
												title='Edit User'
											>
												<Edit size={16} />
											</button>
											{/* <button
												onClick={() => deleteUser(user.id)}
												className='text-red-600 hover:text-red-900 p-1 rounded transition-colors'
												title='Delete User'
											>
												<Trash2 size={16} />
											</button> */}
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			{/* User Form Modal */}
			{showForm && (
				<div className='fixed inset-0 bg-[#00000099] bg-opacity-50 flex items-center justify-center p-4 z-50'>
					<div className='bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
						<div className='p-6'>
							<div className='flex justify-between items-center mb-6'>
								<h2 className='text-2xl font-bold text-gray-900'>
									{editingUser ? 'Edit User' : 'Add New User'}
								</h2>
								<button
									onClick={closeForm}
									className='text-gray-400 hover:text-gray-600 p-2 cursor-pointer'
								>
									<X size={24} />
								</button>
							</div>

							<div className='space-y-6'>
								<div className='grid md:grid-cols-2 gap-4'>
									<div>
										<label className='block text-sm font-medium text-gray-700 mb-1'>
											Full Name
										</label>
										<input
											type='text'
											value={userForm.name}
											onChange={e =>
												setUserForm({ ...userForm, name: e.target.value })
											}
											className='w-full p-3 border rounded-lg outline-none'
											placeholder='Enter full name'
										/>
									</div>
									<div>
										<label className='block text-sm font-medium text-gray-700 mb-1'>
											Email Address
										</label>
										<input
											type='email'
											value={userForm.email}
											onChange={e =>
												setUserForm({ ...userForm, email: e.target.value })
											}
											className='w-full p-3 border rounded-lg outline-none'
											placeholder='Enter email address'
										/>
									</div>
								</div>

								<div>
									<label className='block text-sm font-medium text-gray-700 mb-1'>
										Phone Number
									</label>
									<input
										type='tel'
										value={userForm.phone}
										onChange={e =>
											setUserForm({ ...userForm, phone: e.target.value })
										}
										className='w-full p-3 border rounded-lg outline-none'
										placeholder='+8801711000000'
									/>
								</div>

								<div className='grid md:grid-cols-2 gap-4'>
									<div>
										<label className='block text-sm font-medium text-gray-700 mb-1'>
											Role
										</label>
										<select
											value={userForm.roleId}
											onChange={e =>
												setUserForm({ ...userForm, roleId: e.target.value })
											}
											className='w-full p-3 border rounded-lg outline-none'
										>
											{adminRoles?.roles?.map(role => (
												<option key={role.id} value={role.id}>
													{role.name}
												</option>
											))}
										</select>
									</div>
									<div>
										<label className='block text-sm font-medium text-gray-700 mb-1'>
											Status
										</label>
										<select
											value={userForm.isActive == true ? 'true' : 'false'}
											onChange={e =>
												setUserForm({
													...userForm,
													isActive: e.target.value === 'true',
												})
											}
											className='w-full p-3 border rounded-lg outline-none'
										>
											<option value='true'>Active</option>
											<option value='false'>Inactive</option>
										</select>
									</div>
								</div>

								{!editingUser && (
									<div>
										<label className='block text-sm font-medium text-gray-700 mb-1'>
											Password
										</label>
										<div className='relative'>
											<input
												type={showPasswords['new'] ? 'text' : 'password'}
												value={userForm.password}
												onChange={e =>
													setUserForm({ ...userForm, password: e.target.value })
												}
												className='w-full p-3 border rounded-lg focus:ringoutline-none'
												placeholder='Enter password'
											/>
											<button
												type='button'
												onClick={() => togglePasswordVisibility('new')}
												className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600'
											>
												{showPasswords['new'] ? (
													<EyeOff size={20} />
												) : (
													<Eye size={20} />
												)}
											</button>
										</div>
									</div>
								)}
							</div>

							<div className='flex justify-end gap-4 mt-6'>
								<button
									onClick={closeForm}
									className='px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors'
								>
									Cancel
								</button>
								<button
									onClick={handleSubmit}
									className='px-6 py-2 bg-black hover:bg-black text-white rounded-lg flex items-center gap-2 transition-colors'
								>
									{editingUser ? 'Update User' : 'Create User'}
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default UserManagementComponent;
