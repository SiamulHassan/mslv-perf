import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
	title: 'Mslv Fashion Ecommerce',
	description: 'High Quality Fashion Products',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body className={''}>{children}</body>
		</html>
	);
}
