import { usePermissions } from '@/hooks/usePermissions';
import { Lock } from 'lucide-react';
import React from 'react';

const PermissionGurd = ({ permission, requireAll = false, children }: any) => {
	const { hasPermission, hasAnyPermission, hasAllPermissions, isSuperAdmin } =
		usePermissions();

	const permissions = Array.isArray(permission) ? permission : [permission];

	const hasAccess = requireAll
		? hasAllPermissions(permissions)
		: hasAnyPermission(permissions);
	if (!hasAccess) {
		return (
			<div className='min-h-screen flex flex-col items-center justify-center p-8'>
				<div className='text-center max-w-md'>
					<Lock size={64} className='text-gray-400 mx-auto mb-4' />
					<h1 className='text-2xl font-bold text-gray-900 mb-2'>
						Access Restricted
					</h1>
					<p className='text-gray-600 mb-4'>
						You don't have permission to access this page. Please contact your
						administrator if you believe this is an error.
					</p>
					<div className='bg-gray-100 rounded-lg p-3 text-sm text-gray-500'>
						Required: {permissions.join(', ')}
					</div>
					{/* {isSuperAdmin() && (
						<div className='mt-4 flex items-center justify-center gap-2 text-sm text-red-600'>
							<AlertTriangle size={16} />
							Super admin permissions may not have loaded correctly
						</div>
					)} */}
				</div>
			</div>
		);
	}
	return <>{children}</>;
};

export default PermissionGurd;
