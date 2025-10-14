'use client';

import React from 'react';
import { Check, AlertTriangle, Info } from 'lucide-react';
import { useGetAllQuery } from '@/app/store/services/commonApi';

interface PermissionSelectorProps {
	selectedPermissions: string[];
	onChange: (permissions: string[]) => void;
	disabled?: boolean;
}

export const PermissionSelector: React.FC<any> = ({
	selectedPermissions,
	onChange,
	disabled = false,
}) => {
	const { data: permissionsData, isLoading } = useGetAllQuery({
		path: 'admin/permissions',
	});

	const handlePermissionToggle = (permissionKey: string) => {
		if (disabled) return;

		let newPermissions = [...selectedPermissions];

		if (permissionKey === 'ALL') {
			// If selecting 'all', clear other permissions and set only 'all'
			if (selectedPermissions.includes('ALL')) {
				newPermissions = [];
			} else {
				newPermissions = ['ALL'];
			}
		} else {
			// If selecting a page permission
			if (selectedPermissions.includes('ALL')) {
				// If 'all' is selected, remove it and add only the specific permission
				newPermissions = [permissionKey];
			} else {
				// Toggle the specific permission
				const index = newPermissions.indexOf(permissionKey);
				if (index > -1) {
					newPermissions.splice(index, 1);
				} else {
					newPermissions.push(permissionKey);
				}
			}
		}

		onChange(newPermissions);
	};

	const isPermissionSelected = (permissionKey: string): boolean => {
		return (
			selectedPermissions.includes(permissionKey) ||
			selectedPermissions.includes('ALL')
		);
	};

	const renderCheckbox = (
		isSelected: boolean,
		onClick: () => void,
		disabled: boolean = false
	) => {
		return (
			<button
				type='button'
				onClick={onClick}
				disabled={disabled}
				className={`
          w-5 h-5 border-2 rounded flex items-center justify-center transition-colors
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          ${
						isSelected
							? 'bg-blue-500 border-blue-500 text-white'
							: 'bg-white border-gray-300 hover:border-gray-400'
					}
        `}
			>
				{isSelected && <Check size={12} />}
			</button>
		);
	};

	if (isLoading) {
		return (
			<div className='flex justify-center items-center h-32'>
				<div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'></div>
			</div>
		);
	}

	if (!permissionsData?.success) {
		return (
			<div className='text-center py-8 text-red-600'>
				Failed to load permissions
			</div>
		);
	}

	const { all: superAdminPerm, pages } = permissionsData.data;
	const isSuperAdminSelected = selectedPermissions.includes('ALL');

	return (
		<div className='space-y-4'>
			{/* Super Admin Permission */}
			<div className='p-4 bg-red-50 border border-red-200 rounded-lg'>
				<div className='flex items-start gap-3'>
					<div className='flex items-center gap-2 mt-1'>
						<AlertTriangle size={16} className='text-red-500' />
						{renderCheckbox(
							isSuperAdminSelected,
							() => handlePermissionToggle('ALL'),
							disabled
						)}
					</div>
					<div className='flex-1'>
						<label className='block text-sm font-medium text-red-800 cursor-pointer'>
							{superAdminPerm.label}
						</label>
						<p className='text-xs text-red-600 mt-1'>
							{superAdminPerm.description}
						</p>
						{isSuperAdminSelected && (
							<div className='mt-2 flex items-center gap-1 text-xs text-red-700'>
								<Info size={12} />
								When selected, all other permissions are automatically granted
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Page Permissions */}
			<div className='space-y-2'>
				<h4 className='text-sm font-medium text-gray-700 mb-3'>
					Page Permissions
				</h4>

				<div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
					{pages.map(permission => {
						const isSelected = isPermissionSelected(permission.key);
						const isDisabledBySuper =
							isSuperAdminSelected && permission.key !== 'all';

						return (
							<div
								key={permission.key}
								className={`
                  flex items-center gap-3 p-3 border rounded-lg transition-colors
                  ${
										isDisabledBySuper
											? 'bg-gray-50 border-gray-200'
											: 'bg-white border-gray-200 hover:border-gray-300'
									}
                `}
							>
								{renderCheckbox(
									isSelected,
									() => handlePermissionToggle(permission.key),
									disabled || isDisabledBySuper
								)}
								<div className='flex-1'>
									<label
										className={`
                      block text-sm font-medium cursor-pointer
                      ${isDisabledBySuper ? 'text-gray-500' : 'text-gray-900'}
                    `}
									>
										{permission.label}
									</label>
									<p
										className={`
                    text-xs mt-1 
                    ${isDisabledBySuper ? 'text-gray-400' : 'text-gray-600'}
                  `}
									>
										{permission.description}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};
