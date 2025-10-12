'use client';
import AdminLogin from '@/components/admin-login/Admin-login';
import { AdminGuard } from '@/components/reusableComponents';

export default function AdminPanel() {
	return (
		<AdminGuard allowPublic={true}>
			<AdminLogin />
		</AdminGuard>
	);
}
