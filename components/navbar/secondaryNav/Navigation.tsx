import Link from 'next/link';

const Navigation = ({ scrolled }: any) => {
	const navItems = [
		{ label: 'HOME', href: '/', active: true },
		{ label: 'SHOP', href: '/shop' },
		{ label: 'BLOG', href: '/blog' },
		{ label: 'ABOUT US', href: '/about' },
		{ label: 'CONTACT US', href: '/contact' },
	];

	return (
		<nav className='flex items-center space-x-6'>
			{navItems.map((item: any) => (
				<Link
					key={item.label}
					href={item.href}
					className={`text-[16px] font-normal tracking-wide transition-colors duration-200 ${
						item.active && scrolled
							? 'text-black border-b-2 border-black'
							: item.active && !scrolled
							? 'text-teal-600 border-b-2 border-teal-600'
							: !item.active && scrolled
							? 'text-white'
							: 'text-gray-700 hover:text-teal-600'
					}`}
				>
					{item.label}
				</Link>
			))}
		</nav>
	);
};

export default Navigation;
