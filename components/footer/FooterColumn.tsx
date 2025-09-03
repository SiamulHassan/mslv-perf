// components/footer/FooterColumn.tsx
import { FooterSection } from '@/app/api/fakeApi/footerData';
import Link from 'next/link';

interface Props {
	section: FooterSection;
}

const FooterColumn: React.FC<Props> = ({ section }) => {
	return (
		<div>
			<h3 className='font-semibold text-white text-lg mb-3'>{section.title}</h3>
			<ul className='space-y-1 text-gray-300 text-base'>
				{section?.links?.map((link, i) => (
					<li key={i}>
						<Link href={link.href} target='_blank' className='hover:text-white transition'>
							{link.label}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
};

export default FooterColumn;
