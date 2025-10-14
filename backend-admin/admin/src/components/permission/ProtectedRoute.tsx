'use client';

import React from 'react';
import { AlertTriangle, Lock } from 'lucide-react';
import { usePermissions } from '@/hooks/usePermissions';

interface ProtectedRouteProps {
	permission: string | string[];
	children: React.ReactNode;
	fallback?: React.ReactNode;
	requireAll?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
	permission,
	children,
	fallback,
	requireAll = false,
}) => {
	const { hasPermission, hasAnyPermission, hasAllPermissions } =
		usePermissions();

	const permissions = Array.isArray(permission) ? permission : [permission];

	const hasAccess = requireAll
		? hasAllPermissions(permissions)
		: hasAnyPermission(permissions);

	if (!hasAccess) {
		if (fallback) {
			return <>{fallback}</>;
		}

		return (
			<div className='flex flex-col items-center justify-center min-h-[400px] p-8'>
				<div className='text-center'>
					<Lock size={64} className='text-gray-400 mx-auto mb-4' />
					<h2 className='text-xl font-semibold text-gray-900 mb-2'>
						Access Restricted
					</h2>
					<p className='text-gray-600 mb-4 max-w-md'>
						You don't have permission to access this page. Please contact your
						administrator if you believe this is an error.
					</p>
					<div className='bg-gray-100 rounded-lg p-3'>
						<p className='text-xs text-gray-500'>
							Required: {permissions.join(', ')}
						</p>
					</div>
				</div>
			</div>
		);
	}

	return <>{children}</>;
};
