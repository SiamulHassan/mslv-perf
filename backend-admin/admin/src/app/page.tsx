'use client'
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function HomePage() {

	const router = useRouter()
	
	useEffect(() => {
		const token = localStorage.getItem('token'); // your token key
		if (token && token !== 'null') {
			router.replace('/dashboard');
		}

		if (!token) {
			router.replace('/admin-login');
		}
	}, [router]);
}
