import Link from 'next/link';

const Navigation = () => {
	const navItems = [
		{ label: 'HOME', href: '/', active: true },
		{ label: 'SHOP', href: '/shop' },
		{ label: 'BLOG', href: '/blog' },
		{ label: 'ABOUT US', href: '/about' },
		{ label: 'CONTACT US', href: '/contact' },
	];

	return (
		<nav className='flex items-center space-x-6 justify-self-center'>
			{navItems.map(item => (
				<Link
					key={item.label}
					href={item.href}
					className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
						item.active
							? 'text-teal-600 border-b-2 border-teal-600'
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
