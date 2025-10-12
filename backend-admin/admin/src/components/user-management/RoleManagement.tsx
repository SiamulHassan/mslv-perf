'use client';
import React, { useEffect, useState } from 'react';
import {
	Users,
	Plus,
	Search,
	Edit,
	Trash2,
	Shield,
	Mail,
	Phone,
	Calendar,
	Eye,
	EyeOff,
	Save,
	X,
	UserCheck,
	UserX,
} from 'lucide-react';
import {
	useDeleteByIdMutation,
	useGetAllQuery,
	useGetByIdQuery,
	useGetUsersQuery,
	usePostMutation,
	useUpdateByIdMutation,
} from '@/app/store/services/commonApi';
import { toast } from 'react-toastify';
import { PermissionSelector } from '../permission/PermissionSelector';
import { useSelector } from 'react-redux';

const RoleManagement = () => {
	const [trigger, result] = usePostMutation();
	const { data: permissionsData, isLoading } = useGetAllQuery({
		path: 'admin/permissions',
	});
	// console.log('permissionsData:::::::::::::', permissionsData);
	const { data } = useGetAllQuery({ path: 'admin/roles' });
	console.log('admin roles data', data);

	//// update role
	const [updateRole, updateResult] = useUpdateByIdMutation();
	/// delete role
	const [deleteRole, deleteResult] = useDeleteByIdMutation();
	const [showForm, setShowForm] = useState(false);
	const [selectedPermissions, setSelectedPermissions] = useState([]);
	const [editingAdmin, setEditingAdmin] = useState(null);
	const [showPasswords, setShowPasswords] = useState({});

	const [userForm, setUserForm] = useState({
		name: '',
		description: '',
		isActive: null,
		permissions: [],
	});

	// const openForm = (role = null) => {
	// 	if (role) {
	// 		setEditingAdmin(role);
	// 		setUserForm({
	// 			name: role.name,
	// 			description: role.description,
	// 			isActive: role.isActive,
	// 			permissions: role.permissions,
	// 		});
	// 		setSelectedPermissions(role.permissions);
	// 	} else {
	// 		setEditingAdmin(null);
	// 		setUserForm({
	// 			name: '',
	// 			description: '',
	// 			isActive: null,
	// 			permissions: ['ALL'],
	// 		});
	// 	}
	// 	setShowForm(true);
	// };
	const handlePermissionChange = (values: any) => {
		console.log('permissions values', values);
		setSelectedPermissions(values);
		setUserForm(prev => ({ ...prev, permissions: [...values] }));
	};
	const closeForm = () => {
		setShowForm(false);
		setEditingAdmin(null);
		setUserForm({
			name: '',
			description: '',
			isActive: null,
			permissions: [],
		});
	};

	const handleSubmit = () => {
		if (editingAdmin) {
			// Update existing user
			// console.log('user form update::', userForm);
			// console.log('user form update editingAdmin::', editingAdmin);
			updateRole({
				path: 'admin',
				id: editingAdmin?.id,
				body: userForm,
			});
		} else {
			// Add new role : POST
			console.log('user form::', userForm);
			trigger({ path: 'admin/roles', body: userForm });
			// pass n
		}
		closeForm();
	};

	const deleteUser = role => {
		deleteRole({
			path: 'admin',
			id: role.id,
		});
	};
	useEffect(() => {
		if (result?.isSuccess) {
			toast.success('Role is created');
		}
		if (result.isError) {
			toast.error('Error creating role');
		}
	}, [result]);
	useEffect(() => {
		if (updateResult?.isSuccess) {
			toast.success('Role updated');
		}
		if (updateResult?.isError) {
			toast.error('Error updating role');
		}
	}, [updateResult]);
	useEffect(() => {
		if (deleteResult?.isSuccess) {
			toast.success('Role updated');
		}
		if (deleteResult?.isError) {
			toast.error('Error updating role');
		}
	}, [deleteResult]);

	return (
		<div className=' mx-auto p-6 bg-white rounded-xl shadow-md'>
			{/* Header */}
			<div className='flex flex-col sm:flex-row justify-between sm:items-center gap-6 sm:gap-0 pb-8 border-b-2 border-gray-300'>
				<h1 className='text-3xl font-bold text-gray-900 flex items-center gap-3'>
					<Users />
					New User Role Create
				</h1>
				{/* ///////////////////// Buttons  */}
				{/* <button
					// onClick={() => openForm()}
					className='bg-black hover:bg-[#252525] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all duration-200 cursor-pointer'
				>
					<Plus size={20} />
					Create Role
				</button> */}
			</div>

			{/* User Form Modal */}
			<div className='p-6'>
				<div className='flex justify-between items-center mb-6'>
					<h2 className='text-2xl font-bold text-gray-900'>
						{editingAdmin ? 'Edit Role' : 'Add New Role'}
					</h2>
					<button
						onClick={closeForm}
						className='text-gray-400 hover:text-gray-600 p-2 cursor-pointer'
					>
						<X size={24} />
					</button>
				</div>
				<div className='space-y-6'>
					<div>
						<ul className='flex items-center gap-10'>
							<li className='w-full'>
								<label className='block text-sm font-medium text-gray-700 mb-4'>
									Role Name
								</label>
								<input
									type='text'
									value={userForm.name}
									onChange={e =>
										setUserForm({ ...userForm, name: e.target.value })
									}
									className='w-full p-3 border-2 border-gray-300 rounded-sm outline-none'
									placeholder='Enter full name'
								/>
							</li>

							<li className='w-full'>
								<label className='block text-sm font-medium text-gray-700 mb-4'>
									Role Type
								</label>
								<input
									type='text'
									className='w-full p-3 border-2 border-gray-300 rounded-sm outline-none'
									placeholder='Enter full name'
								/>
							</li>
						</ul>

						<ul className='flex items-center gap-10 mt-4'>

							<li className='w-full'>
								<label className='block text-sm font-medium text-gray-700 mb-4'>
									Password
								</label>
								<input
									type='password'
									className='w-full p-3 border-2 border-gray-300 rounded-sm outline-none'
									placeholder='Enter full name'
								/>
							</li>

							<li className='w-full'>
								<label className='block text-sm font-medium text-gray-700 mb-4'>
									Description
								</label>
								<input
									type='text'
									value={userForm.description}
									onChange={e =>
										setUserForm({
											...userForm,
											description: e.target.value,
										})
									}
									className='w-full p-3 border-2 border-gray-300 rounded-sm outline-none'
									placeholder='Enter full name'
								/>
							</li>
						</ul>

						<div className='flex gap-2 items-center'>
							<input
								type='checkbox'
								value={userForm.isActive}
								checked={userForm.isActive}
								onChange={e =>
									setUserForm({
										...userForm,
										isActive: e.target.checked,
									})
								}
								className='w-5 h-5'
								placeholder='Enter email address'
							/>
							<label className='block text-md mt-2 font-medium text-gray-700 mb-1'>
								Is Active
							</label>
						</div>
					</div>
					{/* All pages here : checked pages gulo visit korte parbe */}
					<div>Permission management</div>
					<PermissionSelector
						selectedPermissions={selectedPermissions}
						// setSelectedPermissions={setSelectedPermissions}
						onChange={handlePermissionChange}
					/>
				</div>

				<div className='flex justify-end gap-8 mt-6'>
					<button
						onClick={closeForm}
						className='px-10 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors bg-black text-white'
					>
						Cancel
					</button>
					<button
						onClick={handleSubmit}
						className='px-10 py-2 bg-navItemsEvents hover:bg-[#252525] text-white rounded-lg flex items-center gap-2 transition-colors'
					>
						{editingAdmin ? 'Update' : 'Create'}
					</button>
				</div>
			</div>
		</div>
	);
};

export default RoleManagement;
