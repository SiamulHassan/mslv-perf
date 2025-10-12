export const PAGE_PERMISSIONS = {
	dashboard: 'Dashboard',
	order_management: 'Order Management',
	product_management: 'Product Management',
	inventory_management: 'Inventory Management',
	customer_management: 'Customer Management',
	reports: 'Reports',
	cms: 'CMS',
	general_settings: 'General Settings',
	user_management_roles: 'User Management & Roles',
	category: 'Category Management',
	couopn_discount: 'Coupon Management',
} as const;

export type PagePermission = keyof typeof PAGE_PERMISSIONS;
// category
//  getPermissions: builder.query<PermissionsResponse, void>({
//       query: () => '/roles/permissions',
//       providesTags: ['Permission'],
//     }),
