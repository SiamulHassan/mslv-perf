/* eslint-disable @typescript-eslint/no-explicit-any */
// import { URL } from '../..';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const URL = process.env.NEXT_PUBLIC_BACKEND || 'http://localhost:5000';

const tags = [
	'donors',
	'donations',
	'roles',
	'groups',
	'expenses',
	'documents',
	'blogs',
	'users',
	'emails',
	'subscriptions',
	'newsletters',
	'auth',
	'/sidebar/crm/page',
	'schema',
	'self',
	'config',
	'uploads',
	'Product',
	'File',
	'products',
	'about-us',
	'blogs',
	'contact-us',
	'how-to-order',
	'refund-policy',
	'terms-conditions',
	'categories',
	'products',
	'orders',
	'collections',
	'users',
	'websettings',
	'filters',
	'home-banners',
	'coupons',
	'admin'
];

export const mainApi = createApi({
	reducerPath: 'mainApi',
	baseQuery: fetchBaseQuery({
		baseUrl: `${URL}`,
		prepareHeaders: (headers, { getState }) => {
			const token: string = (getState() as any).auth?.token;
			if (token) {
				headers.set('authorization', token);
			}
		},
	}),
	tagTypes: tags,
	endpoints: builder => ({}),
});

export default mainApi;
