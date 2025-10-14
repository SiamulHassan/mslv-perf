'use client';

import { useGetByIdQuery } from '@/app/store/services/commonApi';
import { PAGE_PERMISSIONS } from '@/lib/types/pagePermission';
import { useSelector } from 'react-redux';

interface User {
	id: string;
	name: string;
	email: string;
	role: {
		id: string;
		name: string;
		permissions: string[];
	};
}

interface AuthState {
	user: User | null;
	token: string | null;
	isAuthenticated: boolean;
}

interface RootState {
	auth: AuthState;
}

export const usePermissions = () => {
	const user = useSelector((state: RootState) => state);
	let decodedValues: any;
	if (user?.auth?.token) {
		const payloadBase64 = user?.auth?.token.split('.')[1]; // JWT has 3 parts: header.payload.signature
		const decodedJson = atob(payloadBase64); // decode base64
		const decoded = JSON.parse(decodedJson);
		decodedValues = decoded;
	}

	// fetch role form decoded role id and get permissions
	const roleInfo = useGetByIdQuery({
		path: 'admin',
		id: decodedValues?.roleId,
	});
	// console.log('roleInfo"""""""""""""":', roleInfo);
	const hasPermission = (permission: string): boolean => {
		if (!roleInfo?.data?.role?.permissions) return false;

		// Super admin has all permissions
		if (roleInfo?.data?.role?.permissions.includes('ALL')) {
			return true;
		}

		// Check for specific permission
		return roleInfo?.data?.role?.permissions.includes(permission);
	};

	const hasAnyPermission = (permissions: string[]): boolean => {
		return permissions.some(permission => hasPermission(permission));
	};

	const hasAllPermissions = (permissions: string[]): boolean => {
		return permissions.every(permission => hasPermission(permission));
	};

	const isSuperAdmin = (): boolean => {
		return roleInfo?.data?.role?.permissions?.includes('ALL') || false;
	};

	const getAccessiblePages = (): string[] => {
		if (!roleInfo?.data?.role?.permissions) return [];

		if (roleInfo?.data?.role?.permissions.includes('all')) {
			return Object.keys(PAGE_PERMISSIONS);
		}

		return roleInfo?.data?.role?.permissions;
	};
	const getAccessibleMenuItems = (menuItems: any[]): any[] => {
		return menuItems.filter(item => {
			// If item doesn't have permission property, show it (for backward compatibility)
			if (!item.permission) return true;

			// Check if user has permission
			return hasPermission(item.permission);
		});
	};
	return {
		hasPermission,
		hasAnyPermission,
		hasAllPermissions,
		isSuperAdmin,
		getAccessiblePages,
		getAccessibleMenuItems,
		permissions: roleInfo?.data?.role?.permissions || [],
		userRole: roleInfo?.data?.role?.name || '',
	};
};
