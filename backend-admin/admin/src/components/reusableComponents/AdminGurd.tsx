'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '../../app/store/store'; // your store
import { usePermissions } from '@/hooks/usePermissions';
import { Lock } from 'lucide-react';

interface AdminGuardProps {
	children: ReactNode;
	allowPublic?: boolean;
	permission?: any;
	requireAll?: any;
}

export default function AdminGuard({
	children,
	allowPublic = false,
}: AdminGuardProps) {
	const router = useRouter();
	const [loading, setLoading] = useState(true);

	// Get auth state from Redux
	const auth = useSelector((state: RootState) => state.auth);
	const token =
		auth.token ||
		(typeof window !== 'undefined' ? localStorage.getItem('token') : null);

	useEffect(() => {
		// If it's a public page (login) and user is logged in, redirect to dashboard
		if (allowPublic && token && token !== 'null') {
			router.replace('/dashboard');
			return;
		}

		// If it's a protected page and no token, redirect to login
		if (!allowPublic && (!token || token === 'null')) {
			router.replace('/admin-login');
			return;
		}

		setLoading(false);
	}, [token, allowPublic]);

	if (loading) return null;
	// If no specific permission required, just render children
	// if (!permission) {
	// 	return <>{children}</>;
	// }

	return <>{children}</>;
}
