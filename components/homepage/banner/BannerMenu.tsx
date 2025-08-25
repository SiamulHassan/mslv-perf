'use client';
import { Container, Sidebar } from '@/components/reusables';
import React from 'react';
import BannerSlider from './BannerSlider';
import { Menu } from 'lucide-react';
import { categoriesData } from '@/lib/menuData';
import FeaturesBar from './FeaturesBar';

const BannerMenu = () => {
	return (
		<Container>
			<div className='grid grid-cols-[250px_minmax(375px,_1fr)] gap-6 mt-4'>
				<div className=''>
					<Sidebar hoverable={false}>
						<Sidebar.MenuItems data={categoriesData} pagetype='category' />
					</Sidebar>
				</div>
				<div className=''>
					<BannerSlider />
					<div className='mt-4'>
						<FeaturesBar />
					</div>
				</div>
			</div>
		</Container>
	);
};

export default BannerMenu;
