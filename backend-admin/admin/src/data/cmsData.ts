import { FaPhone } from 'react-icons/fa';
import { GiScales, GiShoppingCart } from 'react-icons/gi';
import { IoBriefcaseOutline } from 'react-icons/io5';
import { LuNotebookPen } from 'react-icons/lu';
import { MdOutlineQuestionMark } from 'react-icons/md';
import { PiKeyReturnLight } from 'react-icons/pi';
import { RiPagesLine } from 'react-icons/ri';
import { SlLock } from 'react-icons/sl';
import { TbInfoSquare } from 'react-icons/tb';

export const cmsData = [
	{
		id: 1,
		title: 'Blog',
		path: '/blog',
		icon: LuNotebookPen,
	},
	{
		id: 2,
		title: 'About Us',
		path: '/about-us',
		icon: TbInfoSquare,
	},
	{
		id: 3,
		title: 'Contact Us',
		path: '/contact-us',
		icon: FaPhone,
	},
	{
		id: 4,
		title: 'FAQs',
		path: '/faqs',
		icon: MdOutlineQuestionMark,
	},
	{
		id: 5,
		title: 'How To Order',
		path: '/how-to-order',
		icon: GiShoppingCart,
	},
	{
		id: 6,
		title: 'Privacy Policy',
		path: '/privacy-policy',
		icon: SlLock,
	},
	{
		id: 7,
		title: 'Terms & Conditions',
		path: '/terms-conditions',
		icon: GiScales,
	},
	{
		id: 8,
		title: 'Refund & Returns Policy',
		path: '/refund-policy',
		icon: PiKeyReturnLight,
	},
	// {
	// 	id: 9,
	// 	title: 'Business With Us',
	// 	path: '/business-with-us',
	// 	icon: IoBriefcaseOutline,
	// },
	{
		id: 10,
		title: 'Banner',
		path: '/banner',
		icon: RiPagesLine,
	},
	{
		id: 11,
		title: 'Category',
		path: '/category',
		icon: RiPagesLine,
	},
];
