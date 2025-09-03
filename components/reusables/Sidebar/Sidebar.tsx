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
			<div className={`relative`}>{children}</div>
		</SidebarContext.Provider>
	);
};

// sidebar menu

Sidebar.MenuItems = MenuItems;

export default Sidebar;
