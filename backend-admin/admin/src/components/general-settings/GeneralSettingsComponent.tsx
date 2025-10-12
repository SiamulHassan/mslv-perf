import React from 'react';
import { SocialsLinks, SeoEdit } from '@/components/general-settings';
import { PermissionGurd } from '../reusableComponents';

const GeneralSettingsComponent = () => {
	return (
		<PermissionGurd permission={['general_settings']}>
			{/* Shop Socials */}
			<SocialsLinks />

			{/* SEO */}
			<SeoEdit />
		</PermissionGurd>
	);
};

export default GeneralSettingsComponent;
