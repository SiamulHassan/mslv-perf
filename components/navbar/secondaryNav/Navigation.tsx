import { PrimaryText } from '@/components/reusables/Fonts';
import Link from 'next/link';

const Navigation = ({ scrolled }: any) => {
	const navItems = [
		{ label: 'HOME', href: '/', active: true },
		{ label: 'SHOP', href: '/shop' },
		{ label: 'BLOG', href: '/blog' },
		{ label: 'ABOUT US', href: '/about-us' },
		{ label: 'CONTACT US', href: '/contact-us' },
	];

	return (
		<nav className='flex items-center space-x-6'>
			{navItems.map((item: any) => (
				<Link key={item.label} href={item.href}>
					<PrimaryText
						className={`font-light lg:text-sm xl:text-base transition-colors duration-200 ${
							item.active && scrolled
								? 'text-black border-b-2 border-black'
								: item.active && !scrolled
								? 'text-teal-600 border-b-2 border-teal-600'
								: !item.active && scrolled
								? 'text-white'
								: 'text-categroyMenu hover:text-teal-600'
						}`}
					>
						{item.label}
					</PrimaryText>
				</Link>
			))}
		</nav>
	);
};

export default Navigation;
