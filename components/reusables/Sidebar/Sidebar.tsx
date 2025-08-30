'use client';
import React, { createContext, useContext, useState } from 'react';
import MenuItems from './MenuItems/MenuItems';

type MenuItemProps = {
	data: any[];
	isMobile?: boolean | null;
	pagetype: string;
};

const SidebarContext = createContext<{
	isOpen: boolean;
	hoverable?: boolean;
	setIsOpen: (open: boolean) => void;
} | null>(null);

export const useNavContext = () => {
	const context = useContext(SidebarContext);
	if (!context) throw new Error('useNavContext must be used within NavMenu');
	return context;
};

type SidebarProps = { children: React.ReactNode; hoverable?: boolean };
const Sidebar = ({ children, hoverable }: SidebarProps) => {
	const [isOpen, setIsOpen] = useState(hoverable ? false : true);
	return (
		<SidebarContext.Provider value={{ isOpen, setIsOpen, hoverable }}>
			<div
				className={`relative`}
				onMouseLeave={() => hoverable === true && setIsOpen(false)}
			>
				{children}
			</div>
		</SidebarContext.Provider>
	);
};

// sidebar heading
const MenuHeading = ({ children }: any) => {
	const { isOpen, hoverable, setIsOpen } = useNavContext();
	return (
		<div
			className='px-4 py-[10px] flex bg-black justify-between items-center relative'
			onMouseEnter={() => hoverable === true && setIsOpen(true)}
		>
			{children}
		</div>
	);
};

// sidebar menu

// assigning components
Sidebar.MenuHeading = MenuHeading;
Sidebar.MenuItems = MenuItems;

export default Sidebar;
