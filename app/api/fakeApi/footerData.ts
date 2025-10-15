export interface FooterLink {
	label: string;
	href: string;
}

export interface FooterSection {
	title: string;
	links: FooterLink[];
}

export const footerSections: FooterSection[] = [
	{
		title: 'OUR COMPANY',
		links: [
			{ label: 'FAQs', href: '/faqs' },
			// { label: 'Portfolio', href: '/' },
			{ label: 'About Us', href: '/about-us' },
			{ label: 'Contact Us', href: '/contact-us' },
			{ label: 'Our Sitemap', href: '/' },
			{ label: 'Store Location', href: '/' },
		],
	},
	{
		title: 'OUR POLICY',
		links: [
			{ label: 'How To Order', href: '/how-to-order' },
			// { label: 'Buying Policy', href: '/' },
			// { label: 'Security Policy', href: '/' },
			{ label: 'Privacy Policy', href: '/privacy-policy' },
			{ label: 'Terms & Conditions', href: '/terms-conditions' },
			{ label: 'Refund & Returns Policy', href: '/return-policy' },
		],
	},
	// {
	// 	title: 'SOCIAL LINKS',
	// 	links: [
	// 		{ label: 'Facebook', href: 'https://facebook.com' },
	// 		{ label: 'Youtube', href: 'https://youtube.com' },
	// 		{ label: 'Tiktok', href: 'https://tiktok.com' },
	// 		{ label: 'LinkedIn', href: 'https://linkedin.com' },
	// 		{ label: 'Instagram', href: 'https://instagram.com' },
	// 		{ label: 'Threads', href: 'https://threads.net' },
	// 	],
	// },
	{
		title: 'USEFUL LINKS',
		links: [
			{ label: 'Bulk Order', href: '/bulk-order' },
			{ label: 'Business With Us', href: '/business-with-us' },
			// { label: 'Be a Wholeseller', href: '/' },
			{ label: 'Blog Page', href: '/blog' },
			{ label: 'Share Your Idea', href: '/share-idea' },
			{ label: 'Career', href: '/career' },
		],
	},
];

export const footerApps = [
	{ label: 'App Store', img: '/locals/appStore.png', href: '#' },
	{ label: 'Google Play', img: '/locals/googlePlay.png', href: '#' },
];

export const footerPayments = [
	'/bkash.png',
	'/nagad.png',
	'/rocket.png',
	'/visa.png',
	'/mastercard.png',
];

export const footerShippings = [
	{
		id: 1,
		img: '/locals/shipping/pathao.png',
		link: '#'
	},

	{
		id: 2,
		img: '/locals/shipping/sa-parivaban.png',
		link: '#'
	},

	{
		id: 3,
		img: '/locals/shipping/sunderban-qurier.png',
		link: '#'
	},

	{
		id: 4,
		img: '/locals/shipping/stead-fast.png',
		link: '#'
	},

	{
		id: 5,
		img: '/locals/shipping/redx.png',
		link: '#'
	},

	{
		id: 6,
		img: '/locals/shipping/cash-on-delivery.png',
		link: '#'
	}
];
