import type { Metadata } from 'next';
import { Geist, Geist_Mono, Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from './provider';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import 'react-loading-skeleton/dist/skeleton.css'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});
// add poppins font
const poppins = Poppins({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700', '800'],
	variable: '--font-poppins',
});

export const metadata: Metadata = {
	title: 'MSLV Fashion Admin Panel',
	description: 'MSLV Fashion Admin Panel for managing orders, inventory, customers, and reports.'
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased bg-background`}
			>
				<Providers>
					<ToastContainer />
					{children}
				</Providers>
			</body>
		</html>
	);
}
