'use client'
import { PrimaryText } from '@/components/reusables/Fonts';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navigation = ({ scrolled }: any) => {

	const pathName = usePathname()

	const navItems = [
		{ label: 'HOME', href: '/', active: true },
		{ label: 'SHOP', href: '/shop' },
		{ label: 'BLOG', href: '/blog' },
		{ label: 'ABOUT US', href: '/about-us' },
		{ label: 'CONTACT US', href: '/contact-us' },
	];

	const activeNav = (href: string) => {
		return pathName === href
	}

	return (
		<nav className='flex items-center space-x-6'>
			{navItems.map((item: any) => (
				<Link key={item.label} href={item.href} target='_blank'>
					 <PrimaryText
            className={`font-light lg:text-sm xl:text-base transition-colors duration-200 ${
              activeNav(item.href) && scrolled
                ? "text-black border-b-2 border-black"
                : activeNav(item.href) && !scrolled
                ? "text-navActive border-b-2 border-navActive"
                : !activeNav(item.href) && scrolled
                ? "text-white"
                : "text-categroyMenu hover:text-navActive"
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
