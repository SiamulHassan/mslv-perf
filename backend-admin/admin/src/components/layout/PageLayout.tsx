'use client';

import { useState, type ReactNode, useEffect } from 'react';
import { sidebar } from '@/data/sidebarData';
import { Sidebar } from '../sidebar';
import { Navbar } from '../navbar';
import { LogoDark } from '../icons';

type Props = {
	children: ReactNode;
};

export default function PageLayout({ children }: Props) {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		// Detect if screen is below 1024px (lg breakpoint)
		const checkIfMobile = () => {
			setIsMobile(window.innerWidth < 1024);
		};

		checkIfMobile();
		window.addEventListener('resize', checkIfMobile);
		return () => window.removeEventListener('resize', checkIfMobile);
	}, []);

	const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
	const closeSidebar = () => setSidebarOpen(false);

	return (
		<div
			className='antialiased min-h-screen flex flex-col '
		>
			{/* Sticky Navbar */}
			<header className='sticky top-0 z-50 w-full  bg-box'>
				<div className='grid grid-cols-6'>
					{/* Logo only visible on lg and above */}
					<div className='hidden lg:flex items-center col-span-1 bg-[#f8fafc] px-6'>
						<LogoDark />
					</div>
					<div className='col-span-6 lg:col-span-5'>
						<Navbar onToggleSidebar={toggleSidebar} />
					</div>
				</div>
			</header>

			<div className='relative grid grid-cols-6'>
				{/* Desktop Sidebar visible only on lg+ */}
				<div className='hidden lg:block col-span-1'>
					<Sidebar
						menuItems={sidebar}
						onItemClick={isMobile ? closeSidebar : undefined}
					/>
				</div>

				{/* Sidebar overlay for small/medium devices */}
				<div
					className={`fixed inset-0 bg-insetBgColor backdrop-blur-[2px] z-30 lg:hidden transition-opacity duration-300 ${
						sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
					}`}
					onClick={closeSidebar}
				/>

				<div
					className={`fixed top-0 left-0 z-40 w-64 h-full bg-[#f8fafc] border-r border-commonBorderColor shadow-md transform transition-transform duration-300 lg:hidden ${
						sidebarOpen ? 'translate-x-0' : '-translate-x-full'
					}`}
				>
					<Sidebar menuItems={sidebar} onItemClick={closeSidebar} />
				</div>

				{/* Main Content */}
				<div className='col-span-6 lg:col-span-5 bg-background'>
					<div className='p-4 md:p-6 lg:p-12'>{children}</div>
				</div>
			</div>
		</div>
	);
}
