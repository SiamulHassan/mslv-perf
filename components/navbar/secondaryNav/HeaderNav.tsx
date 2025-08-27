import ActionButtons from './ActionButtons';
import CategoriesDropdown from './CategoriesDropdown';

import Navigation from './Navigation';

const Header = () => {
	return (
		<header className='w-full'>
			{/* Main Header */}
			<div className=''>
				<div className='grid grid-cols-[0.6fr_1fr_1fr] w-full'>
					{/* Categories Dropdown */}
					<CategoriesDropdown />

					{/* Navigation */}
					<Navigation />

					{/* Action Buttons */}
					<ActionButtons />
				</div>
			</div>
		</header>
	);
};

export default Header;
