import { FaTruck } from 'react-icons/fa';
import {
	FiHome,
	FiSettings,
	FiShoppingCart,
	FiSliders,
	FiUserCheck,
	FiUsers,
} from 'react-icons/fi';
import { HiOutlineDocumentReport } from 'react-icons/hi';
import { MdDiscount, MdInventory } from 'react-icons/md';
import { RiDatabaseLine } from 'react-icons/ri';

export const sidebar = [
	{
		id: 1,
		title: 'Dashboard',
		path: '/dashboard',
		icon: FiHome,
		permission: 'dashboard',
	},
	{
		id: 2,
		title: 'Order Management',
		path: '/order-management',
		icon: FiShoppingCart,
		permission: 'order_management',
	},
	{
		id: 3,
		title: 'Product Management',
		path: '/product-management',
		icon: MdInventory,
		permission: 'product_management',
	},
	{
		id: 4,
		title: 'Inventory Management',
		path: '/inventory-management',
		icon: RiDatabaseLine,
		permission: 'inventory_management',
	},
	{
		id: 5,
		title: 'Customer Management',
		path: '/customer-management',
		icon: FiUsers,
		permission: 'customer_management',
	},
	{
		id: 6,
		title: 'Digital Marketing',
		path: '/digital-marketing',
		icon: HiOutlineDocumentReport,
		permission: 'digital marketing',
	},
	{
		id: 7,
		title: 'Courier',
		path: '/courier',
		icon: FaTruck
	},
	{
		id: 8,
		title: 'Reports',
		path: '/reports-invoice',
		icon: HiOutlineDocumentReport,
		permission: 'reports',
	},
	{ id: 9, title: 'CMS', path: '/cms', icon: FiSettings },
	{
		id: 10,
		title: 'General Settings',
		path: '/general-settings',
		icon: FiSliders,
		permission: 'general_settings',
	},
	{
		id: 11,
		title: 'User Management & Roles',
		path: '/user-management',
		icon: FiUserCheck,
		permission: 'user_management_roles',
	},
	{
		id: 12,
		title: 'Coupons & Discounts',
		path: '/coupons-discounts',
		icon: MdDiscount,
		permission: 'cms',
	},
];
