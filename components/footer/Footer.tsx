import React from 'react';
import FooterTop from './FooterTop';
import FooterBottom from './FooterBottom';
import Link from 'next/link';
import { footerApps, footerSections } from '@/app/api/fakeApi/footerData';
import FooterColumn from './FooterColumn';
import { Container, Flex } from '../reusables';

type Props = {};

const Footer = (props: Props) => {
	return (
		<footer className='bg-[#555555] text-[#ffffff] text-sm'>
			<Container className='mx-auto px-4'>
				{/* Top */}
				<FooterTop />

				{/* Middle */}
				<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 py-8 border-b border-t border-gray-400'>
					{footerSections?.map((section, i) => (
						<FooterColumn key={i} section={section} />
					))}

					{/* Apps */}
					<div>
						<h3 className='font-semibold text-white'>AVAILABLE ON:</h3>
						<Flex className='gap-2 my-4'>
							{footerApps.map((app, i) => (
								<Link key={i} href={app.href}>
									<div className='w-14 h-4 bg-amber-50'></div>
									{/* <img src={app.img} alt={app.label} /> */}
								</Link>
							))}
						</Flex>
						<p className='text-white font-semibold'>Join our newsletter!</p>
						<p className='text-xs text-gray-400'>
							Will be used in accordance with our{' '}
							<Link href='/privacy-policy' className='text-yellow-500'>
								Privacy Policy
							</Link>
						</p>
					</div>
				</div>

				{/* Bottom */}
				<FooterBottom />

				<p className='text-center text-gray-400 py-4 text-xs'>
					© MSLV Fashion. 2025. All Rights & Reserved
				</p>
			</Container>
		</footer>
	);
};

export default Footer;
