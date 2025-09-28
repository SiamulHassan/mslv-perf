import type { Metadata } from 'next';
import './globals.css';
// import 'react-loading-skeleton/dist/skeleton.css';
import getAll from '@/lib/ssr/getAll';

export async function generateMetadata(): Promise<Metadata> {
  const allMetaDatas = await getAll({ path: 'websettings' });
//   console.log('metaDatas', allMetaDatas);

  return {
    title: allMetaDatas?.settings[0]?.metaTitle ?? 'Mslv Fashion Ecommerce',
    description: allMetaDatas?.settings[0]?.metaDescription ?? 'High Quality Fashion Products',
		icons: {
			icon: allMetaDatas?.settings[0]?.metaImg ?? '/locals/favicon.ico',
		}
  };
}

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
