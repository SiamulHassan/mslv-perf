import getAll from '@/lib/ssr/getAll';
import ActionButtons from './ActionButtons';
import CategoriesDropdown from './CategoriesDropdown';

import Navigation from './Navigation';

type HeaderProps = {
	scrolled?: boolean;
	catData?: any[]
};

const Header = ({ scrolled, catData }: HeaderProps) => {

	// const categories = await getAll({ path: ""})

	return (
		<header className='w-full'>
			{/* Main Header */}
			<div className=''>
				<div className='grid grid-cols-[0.6fr_1fr_1fr] w-full'>
					{/* Categories Dropdown */}
					<CategoriesDropdown scrolled={scrolled} catData={catData} />

					{/* Navigation */}
					<Navigation scrolled={scrolled} />

					{/* Action Buttons */}
					<ActionButtons scrolled={scrolled} />
				</div>
			</div>
		</header>
	);
};

export default Header;
