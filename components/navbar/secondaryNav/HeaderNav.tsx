import ActionButtons from './ActionButtons';
import CategoriesDropdown from './CategoriesDropdown';

import Navigation from './Navigation';

type HeaderProps = {
	scrolled?: boolean;
};

const Header = ({ scrolled }: HeaderProps) => {
	return (
		<header className='w-full'>
			{/* Main Header */}
			<div className=''>
				<div className='grid grid-cols-[0.6fr_1fr_1fr] w-full'>
					{/* Categories Dropdown */}
					<CategoriesDropdown scrolled={scrolled}/>

					{/* Navigation */}
					<Navigation scrolled={scrolled} />

					{/* Action Buttons */}
					<ActionButtons scrolled={scrolled}/>
				</div>
			</div>
		</header>
	);
};

export default Header;
