import type { Metadata } from 'next';
import './globals.css';
import Script from 'next/script';
import getAll from '@/lib/ssr/getAll';

// ✅ Dynamic metadata (optional)
export async function generateMetadata(): Promise<Metadata> {
	const allMetaDatas = await getAll({ path: 'websettings' });

	const metaTitle =
		allMetaDatas?.settings?.[0]?.metaTitle ?? 'Mslv Fashion Ecommerce';
	const metaDescription =
		allMetaDatas?.settings?.[0]?.metaDescription ??
		'High Quality Fashion Products';
	const metaImg = allMetaDatas?.settings?.[0]?.metaImg || '/fav-icon.png';

	return {
		title: metaTitle,
		description: metaDescription,
		icons: {
			icon: metaImg,
		},
	};
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			{/* ✅ Google Tag Manager script (HEAD) */}
			<Script id='gtm-script' strategy='afterInteractive'>
				{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
				new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
				j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
				'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
				})(window,document,'script','dataLayer','GTM-MVBHVWK4');`}
			</Script>

			<body>
				{/* ✅ Google Tag Manager (noscript) — must be immediately after <body> */}
				<noscript>
					<iframe
						src='https://www.googletagmanager.com/ns.html?id=GTM-MVBHVWK4'
						height='0'
						width='0'
						style={{ display: 'none', visibility: 'hidden' }}
					></iframe>
				</noscript>

				{children}
			</body>
		</html>
	);
}

// OLD version
// import type { Metadata } from 'next';
// import './globals.css';
// // import 'react-loading-skeleton/dist/skeleton.css';
// import getAll from '@/lib/ssr/getAll';

// // export async function generateMetadata(): Promise<Metadata> {
// //   const allMetaDatas = await getAll({ path: 'websettings' });
// // //   console.log('metaDatas', allMetaDatas);

// //   return {
// //     title: allMetaDatas?.settings[0]?.metaTitle ?? 'Mslv Fashion Ecommerce',
// //     description: allMetaDatas?.settings[0]?.metaDescription ?? 'High Quality Fashion Products',
// // 		icons: {
// // 			icon: allMetaDatas?.settings[0]?.metaImg ?? '/public/locals/fav-icon.png',
// // 		}
// //   };
// // }
// export async function generateMetadata(): Promise<Metadata> {
// 	const allMetaDatas = await getAll({ path: 'websettings' });

// 	const metaTitle =
// 		allMetaDatas?.settings?.[0]?.metaTitle ?? 'Mslv Fashion Ecommerce';
// 	const metaDescription =
// 		allMetaDatas?.settings?.[0]?.metaDescription ??
// 		'High Quality Fashion Products';
// 	const metaImg =
// 		allMetaDatas?.settings?.[0]?.metaImg || '/fav-icon.png'; //

// 	return {
// 		title: metaTitle,
// 		description: metaDescription,
// 		icons: {
// 			icon: metaImg, //
// 		},
// 	};
// }
// export default function RootLayout({
// 	children,
// }: Readonly<{
// 	children: React.ReactNode;
// }>) {
// 	return (
// 		<html lang='en'>
// 			<body className={''}>{children}</body>
// 		</html>
// 	);
// }
