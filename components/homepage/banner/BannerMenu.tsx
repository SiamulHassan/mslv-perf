'use client';
import { Container, Sidebar } from '@/components/reusables';
import React from 'react';
import BannerSlider from './BannerSlider';
import { Menu } from 'lucide-react';
import { categoriesData } from '@/app/api/fakeApi/menuData';
import FeaturesBar from './FeaturesBar';

const BannerMenu = () => {
	return (
		<Container>
			<div className='grid grid-cols-[260px_minmax(375px,_1fr)] gap-6 mt-4'>
				<div className='relative w-full'>
					<div className='absolute w-[12px] h-[12px] bg-bodyColor rotate-45 z-20 -top-[5.8px] left-4 border-t border-l border-subHeader'></div>
					<Sidebar hoverable={false}>
						<Sidebar.MenuItems data={categoriesData} pagetype='category' />
					</Sidebar>
				</div>
				<div className=''>
					<BannerSlider />
					<div className='mt-4 px-4'>
						<FeaturesBar />
					</div>
				</div>
			</div>
		</Container>
	);
};

export default BannerMenu;
