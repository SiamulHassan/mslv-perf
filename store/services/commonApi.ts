/* eslint-disable @typescript-eslint/no-explicit-any */
import mainApi from './mainApi';

export const commonApi = mainApi.injectEndpoints({
	overrideExisting: true,
	endpoints: builder => ({
		//
		// File upload endpoints
		getFiles: builder.query<
			{
				message: string;
				data: any[];
				pagination: {
					total: number;
					limit: number;
					offset: number;
					hasMore: boolean;
				};
			},
			{
				folder?: string;
				fileType?: string;
				limit?: number;
				offset?: number;
			}
		>({
			query: params => ({
				url: '/upload',
				params,
			}),
			providesTags: ['File'],
		}),

		getFile: builder.query<any, any>({
			query: id => `/upload/${id}`,
			providesTags: (result, error, id) => [{ type: 'File', id }],
		}),

		uploadFile: builder.mutation<any, any>({
			query: formData => ({
				url: '/upload',
				method: 'POST',
				body: formData,
			}),
			invalidatesTags: ['File'],
		}),

		deleteFile: builder.mutation<any, any>({
			query: key => ({
				url: `/upload/${key}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['File'],
		}),

		updateFile: builder.mutation<any, any>({
			query: ({ id, file }) => ({
				url: `/upload/${id}`,
				method: 'PUT',
				body: file,
			}),
			invalidatesTags: (result, error, { id }) => [{ type: 'File', id }],
		}),

		// sign in user
		signIn: builder.mutation<any, any>({
			query: credentials => ({
				url: '/auth/register',
				method: 'POST',
				body: credentials,
			}),
			invalidatesTags: ['User'],
		}),

		// login
		login: builder.mutation<any, any>({
			query: credentials => ({
				url: '/auth/login',
				method: 'POST',
				body: credentials,
			}),
			invalidatesTags: ['User'],
		}),

		// get user by id
		userInfo: builder.query<any, any>({
			query: (id: any) => ({
				url: `/auth/${id}`,
				method: 'GET',
			}),
			providesTags: ['User'],
		}),

		// add to cart product
		addToCart: builder.mutation<any, any>({
			query: product => ({
				url: '/orders/cart-total',
				method: 'GET',
				body: product,
			}),
			invalidatesTags: ['addToCart'],
		}),

		createProduct: builder.mutation<any, any>({
			query: product => ({
				url: '/products',
				method: 'POST',
				body: product,
			}),
			invalidatesTags: ['Product'],
		}),
		// get cetegory from backend
		getCategory: builder.query<any, { type?: string }>({
			query: ({ type }) => {
				let url = '/categories';
				if (type) {
					url += `?type=${type}`;
				}
				return url;
			},
			providesTags: ['categories'],
		}),

		// create category from admin panel and add to backend
		addCategory: builder.mutation<any, any>({
			query: (body): any => ({
				url: `/categories`,
				method: 'POST',
				body,
			}),
			invalidatesTags: ['categories'],
		}),

		// create products from admin panel and add to backend
		addProducts: builder.mutation<any, any>({
			query: (body): any => ({
				url: `/products`,
				method: 'POST',
				body,
			}),
			invalidatesTags: ['products'],
		}),

		// update products from admin panel and add to backend
		updateProducts: builder.mutation<
			any,
			{ path: string; id: string; body: any; invalidate?: string[] }
		>({
			query: ({ path, id, body, invalidate }): any => ({
				url: `${path}/${id}`,
				method: 'PUT',
				body: body,
			}),
			invalidatesTags: (result, error, { path, id, invalidate = [] }: any) => [
				path,
				...invalidate,
			],
		}),

		// get products from admin panel and add to backend
		getProducts: builder.query<any, any>({
			query: ({ filters = {} }: { filters?: any }) => ({
				url: `/products`,
				params: { ...filters },
			}),
			providesTags: ['products'],
		}),

		// delete products from admin panel
		deleteProduct: builder.mutation<any, any>({
			query: (id): any => ({
				url: `/products/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['products'],
		}),

		// about us contents get
		getAboutUs: builder.query<any[], void>({
			query: () => `/about-contents`,
			transformResponse: (response: { success: boolean; data: any[] }) =>
				response.data,
			providesTags: ['about-us'],
		}),

		// about us contents add
		addAboutUs: builder.mutation<any, any>({
			query: (body): any => ({
				url: `/about-contents`,
				method: 'POST',
				body,
			}),
			invalidatesTags: ['about-us'],
		}),

		// edit about us contents
		editAboutUs: builder.mutation<any, any>({
			query: ({ id, body }): any => ({
				url: `/about-contents/${id}`,
				method: 'PUT',
				body,
			}),
			invalidatesTags: ['about-us'],
		}),

		// delete about us contents
		deleteAboutUs: builder.mutation<any, any>({
			query: (id): any => ({
				url: `/about-contents/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['about-us'],
		}),

		// get blog from backend
		getBlogs: builder.query<any[], void>({
			query: () => ({
				url: `/blogs`,
			}),
			providesTags: ['blogs'],
		}),

		// create blog from admin panel
		addBlog: builder.mutation<any, any>({
			query: (body): any => ({
				url: `/blogs`,
				method: 'POST',
				body,
			}),
			invalidatesTags: ['blogs'],
		}),

		// edit blog from admin panel
		editBlog: builder.mutation<any, any>({
			query: ({ id, body }): any => ({
				url: `/blogs/${id}`,
				method: 'PUT',
				body,
			}),
			invalidatesTags: ['blogs'],
		}),

		// get contact us from backend
		getContactUs: builder.query<any, void>({
			query: () => ({
				url: `/contact-contents`,
			}),
			providesTags: ['contact-us'],
		}),

		// edit contact us from admin panel
		editContactUs: builder.mutation<any, any>({
			query: ({ id, body }): any => ({
				url: `/contact-contents/${id}`,
				method: 'PUT',
				body,
			}),
			invalidatesTags: ['contact-us'],
		}),

		// add conatct us from admin panel
		addContactUs: builder.mutation<any, any>({
			query: (body): any => ({
				url: `/contact-contents`,
				method: 'POST',
				body,
			}),
			invalidatesTags: ['contact-us'],
		}),

		// get how to order from backend
		getHowToOrder: builder.query<any, void>({
			query: () => ({
				url: `/how-to-order`,
			}),
			providesTags: ['how-to-order'],
		}),

		// add how to order from admin panel
		addHowToOrder: builder.mutation<any, any>({
			query: (body): any => ({
				url: `/how-to-order`,
				method: 'POST',
				body,
			}),
			invalidatesTags: ['how-to-order'],
		}),

		// edit how to order from admin panel
		editHowToOrder: builder.mutation<any, any>({
			query: ({ id, body }): any => ({
				url: `/how-to-order/${id}`,
				method: 'PUT',
				body,
			}),
			invalidatesTags: ['how-to-order'],
		}),

		// add refund policy from admin panel
		addRefundPolicy: builder.mutation<any, any>({
			query: (body): any => ({
				url: `/refund-policy`,
				method: 'POST',
				body,
			}),
			invalidatesTags: ['refund-policy'],
		}),

		// edit refund policy from admin panel
		editRefundPolicy: builder.mutation<any, any>({
			query: ({ id, body }): any => ({
				url: `/refund-policy/${id}`,
				method: 'PUT',
				body,
			}),
			invalidatesTags: ['refund-policy'],
		}),

		// get refund policy from backend
		getRefundPolicy: builder.query<any[], void>({
			query: () => ({
				url: `/refund-policy`,
			}),
			providesTags: ['refund-policy'],
		}),

		// get terms and conditions from backend
		getTermsAndConditions: builder.query<any, void>({
			query: () => ({
				url: `/terms-conditions`,
			}),
			providesTags: ['terms-conditions'],
		}),

		// add terms and conditions from admin panel
		addTermsAndConditions: builder.mutation<any, any>({
			query: (body): any => ({
				url: `/terms-conditions`,
				method: 'POST',
				body,
			}),
			invalidatesTags: ['terms-conditions'],
		}),

		// edit terms and conditions from admin panel
		editTermsAndConditions: builder.mutation<any, any>({
			query: ({ id, body }): any => ({
				url: `/terms-conditions/${id}`,
				method: 'PUT',
				body,
			}),
			invalidatesTags: ['terms-conditions'],
		}),

		// order placemnet
		addOrderPlacement: builder.mutation<any, any>({
			query: body => ({
				url: `/orders`,
				method: 'POST',
				body,
			}),
			invalidatesTags: ['orders'],
		}),

		// single product page
		getSingleProduct: builder.query<any, any>({
			query: (id: any) => `/products/${id}`,
			providesTags: ['singleProduct'],
		}),

		// add coupon
		addCoupon: builder.mutation<any, any>({
			query: body => ({
				url: '/orders/cart-total',
				method: 'POST',
				body,
				providesTags: ['coupon'],
			}),
		}),

		getFilters: builder.query<any, string>({
			query: (path: string) => `${path}/get/filters`,
			providesTags: ['filters'],
		}),

		getSchema: builder.query<any, string>({
			query: (path: string) => `${path}/get/schema`,
			providesTags: ['schema'],
		}),

		getRoute: builder.query<any, string>({
			query: (path: string) => `${path}/get/route`,
			providesTags: ['route'],
		}),

		getConfig: builder.query<any, string>({
			query: (path: string) => `${path}/get/config`,
			providesTags: ['config'],
		}),

		getCount: builder.query<any, any>({
			query: ({ path, filters = {} }: { path: string; filters?: any }) => ({
				url: `${path}/get/count`,
				params: { ...filters },
			}),
			providesTags: (result, error, { path }) => [path],
		}),
		getSum: builder.query<any, any>({
			query: ({
				path,
				field,
				filters = {},
			}: {
				path: string;
				field: string;
				filters?: any;
			}) => ({
				url: `${path}/get/sum/${field}`,
				params: { ...filters },
			}),
			providesTags: (result, error, { path }) => [path],
		}),
		getAll: builder.query<any, any>({
			query: ({
				sort = '-createdAt',
				page = 1,
				limit = 999,
				search = '',
				isActive,
				filters = {},
				path,
			}) => ({
				url: path,
				params: { sort, page, limit, search, isActive, ...filters },
			}),
			providesTags: (result, error, { path }) => [path],
		}),

		getSelectData: builder.query<any, string>({
			query: (id: any) => `${id}?limit=1000&sort=name`,
			providesTags: [
				'filters',
				'products',
				'brands',
				'categories',
				'coupons',
				'collections',
			],
		}),
		getById: builder.query<
			any,
			{ path: string; id: any; invalidate?: string[] }
		>({
			query: ({ path, id, invalidate = [] }): any => `${path}/${id}`,
			providesTags: (result, error, { path, invalidate = [] }: any) => [
				path,
				...invalidate,
			],
		}),

		get: builder.query<any, { path: string; invalidate?: string[] }>({
			query: ({ path, invalidate = [] }): any => `${path}`,
			providesTags: (result, error, { path, invalidate = [] }: any) => [
				path,
				...invalidate,
			],
		}),

		getOne: builder.query<any, { path: string; invalidate?: string[] }>({
			query: ({ path, invalidate = [] }): any => `${path}/get/one`,
			providesTags: (result, error, { path, invalidate = [] }: any) => [
				path,
				...invalidate,
			],
		}),

		getByIdToEdit: builder.query<
			any,
			{ path: string; id: any; invalidate?: string[] }
		>({
			query: ({ path, id, invalidate }): any => `${path}/edit/${id}`,
			providesTags: (result, error, { path, invalidate = [] }: any) => [
				path,
				...invalidate,
			],
		}),

		// ============== post

		post: builder.mutation<
			any,
			{ path: string; body: any; invalidate?: string[]; type?: string }
		>({
			query: ({ path, body, invalidate }): any => ({
				url: path,
				method: 'POST',
				body: body,
			}),
			invalidatesTags: (result, error, { path, invalidate = [] }: any) => [
				'filters',
				path,
				...invalidate,
			],
		}),
		export: builder.mutation<
			any,
			{ path: string; body: any; invalidate?: string; type?: string }
		>({
			query: ({ path, body, invalidate, type = 'csv' }): any => ({
				url: `${path}/export/${type}`,
				method: 'POST',
				body: { fields: body },
				responseHandler: (response: any) => response.blob(),
			}),
			onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
				try {
					const result = await queryFulfilled;

					const url = window.URL.createObjectURL(result.data);
					const link = document.createElement('a');
					link.href = url;
					const date = new Date();
					const fileExtension = arg.type == 'pdf' ? 'pdf' : 'csv';

					const timestamp = date.toISOString().replace(/[:.]/g, '-');
					const name = arg?.path.toUpperCase().replace('/', '_');
					link.setAttribute(
						'download',
						`${name}_${timestamp}.${fileExtension}`
					);

					document.body.appendChild(link);
					link.click();
					link.remove();
				} catch (e: any) {
					//throw new Error(e.message);
				}
			},
		}),

		exportMany: builder.mutation<
			any,
			{ path: string; body: any; invalidate?: string; type?: string }
		>({
			query: ({ path, body, invalidate, type = 'csv' }): any => ({
				url: `${path}/export/${type}`,
				method: 'POST',
				body: { fields: body?.fields, ids: body?.ids },
				responseHandler: (response: any) => response.blob(),
			}),
			onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
				try {
					const result = await queryFulfilled;

					const url = window.URL.createObjectURL(result.data);
					const link = document.createElement('a');
					link.href = url;
					const date = new Date();
					const timestamp = date.toISOString().replace(/[:.]/g, '-');
					link.setAttribute('download', `data_${timestamp}.csv`);

					document.body.appendChild(link);
					link.click();
					link.remove();
				} catch (e: any) {
					//throw new Error(e.message);
				}
			},
		}),
		updateById: builder.mutation<
			any,
			{ path: string; id: string; body: any; invalidate?: string[] }
		>({
			query: ({ path, id, body, invalidate }): any => ({
				url: `${path}/${id}`,
				method: 'PUT',
				body: body,
			}),
			invalidatesTags: (result, error, { path, id, invalidate = [] }: any) => [
				path,
				'User',
				...invalidate,
			],
		}),
		deleteById: builder.mutation<
			any,
			{ path: string; id: string; invalidate?: string[] }
		>({
			query: ({ path, id, invalidate }): any => ({
				url: `${path}/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: (result, error, { path, id, invalidate = [] }: any) => [
				path,
				...invalidate,
			],
		}),
		updateMany: builder.mutation<
			any,
			{ path: string; body: any; invalidate?: any }
		>({
			query: ({ path, body }): any => ({
				url: `${path}/update/many`,
				method: 'PUT',
				body: body,
			}),
			invalidatesTags: (result, error, { path, invalidate = '' }) => [
				path,
				invalidate,
			],
		}),
		copyItem: builder.mutation<
			any,
			{ path: string; body: any; invalidate?: string[] }
		>({
			query: ({ path, body, invalidate }): any => ({
				url: `${path}/copy/${body.id}`,
				method: 'PUT',
				body: body,
			}),
			invalidatesTags: (result, error, { path, invalidate = [] }) => [
				path,
				...invalidate,
			],
		}),
		//////
		// list reviews
		getProductReviews: builder.query<
			{
				data: any[];
				meta: { page: number; limit: number; total: number; pages: number };
			},
			{ productId: string; page?: number; limit?: number }
		>({
			query: ({ productId, page = 1, limit = 10 }) =>
				`/products/${productId}/reviews?page=${page}&limit=${limit}`,
			providesTags: (res, err, arg) =>
				res
					? [
							...res.data.map(r => ({ type: 'Reviews' as const, id: r.id })),
							{ type: 'Reviews', id: `LIST-${arg.productId}` },
					  ]
					: [{ type: 'Reviews', id: `LIST-${arg.productId}` }],
		}),
		// create
		createProductReview: builder.mutation<
			any,
			{
				productId: string;
				userId: string;
				rating: number;
				title?: string;
				comment: string;
				orderItemId?: string;
			}
		>({
			query: ({ productId, ...body }) => ({
				url: `/products/${productId}/reviews`,
				method: 'POST',
				body,
			}),
			invalidatesTags: (res, err, arg) => [
				{ type: 'Reviews', id: `LIST-${arg.productId}` },
				{ type: 'Product', id: arg.productId },
			],
		}),

		// update
		updateReview: builder.mutation<
			any,
			{ id: string; rating?: number; title?: string; comment?: string }
		>({
			query: ({ id, ...body }) => ({
				url: `/reviews/${id}`,
				method: 'PUT',
				body,
			}),
			invalidatesTags: res =>
				res?.data?.productId
					? [
							{ type: 'Reviews', id: `LIST-${res.data.productId}` },
							{ type: 'Product', id: res.data.productId },
							{ type: 'Reviews', id: res.data.id },
					  ]
					: [],
		}),
		// delete
		deleteReview: builder.mutation<any, { id: string; productId: string }>({
			query: ({ id }) => ({ url: `/reviews/${id}`, method: 'DELETE' }),
			invalidatesTags: (res, err, arg) => [
				{ type: 'Reviews', id: `LIST-${arg.productId}` },
				{ type: 'Product', id: arg.productId },
			],
		}),
		getProductBySlug: builder.query<any, string>({
			query: slug => `/products/${slug}`,
			providesTags: (res, err, slug) => [{ type: 'Product', id: res?.id }],
		}),

		///////
		deleteProductlistByKeyId: builder.mutation<
			any,
			{ path: string; id: string; key: string; invalidate?: string[] }
		>({
			query: ({ path, id, key, invalidate }): any => ({
				url: `${path}/${id}?key=${key}`,
				method: 'DELETE',
			}),
			invalidatesTags: (result, error, { path, id, invalidate }: any) => [
				path,
				...invalidate,
			],
		}),
	}),
	//
});

export const {
	useGetProductBySlugQuery,
	useGetProductReviewsQuery,
	useCreateProductReviewMutation,
	useUpdateReviewMutation,
	useDeleteReviewMutation,
	useAddCouponMutation,
	useUserInfoQuery,
	useLoginMutation,
	useSignInMutation,
	useGetSingleProductQuery,
	useAddOrderPlacementMutation,
	useGetCategoryQuery,
	useAddCategoryMutation,
	useAddProductsMutation,
	useUpdateProductsMutation,
	useGetProductsQuery,
	useDeleteProductMutation,
	useGetAboutUsQuery,
	useAddAboutUsMutation,
	useDeleteAboutUsMutation,
	useEditAboutUsMutation,
	useAddBlogMutation,
	useEditBlogMutation,
	useGetBlogsQuery,
	useAddContactUsMutation,
	useEditContactUsMutation,
	useGetContactUsQuery,
	useAddHowToOrderMutation,
	useEditHowToOrderMutation,
	useGetHowToOrderQuery,
	useAddRefundPolicyMutation,
	useEditRefundPolicyMutation,
	useGetRefundPolicyQuery,
	useAddTermsAndConditionsMutation,
	useEditTermsAndConditionsMutation,
	useGetTermsAndConditionsQuery,
	useGetFiltersQuery,
	useGetSelectDataQuery,
	useGetByIdQuery,
	useUpdateByIdMutation,
	useGetAllQuery,
	useDeleteByIdMutation,
	usePostMutation,
	useGetCountQuery,
	useExportMutation,
	useUpdateManyMutation,
	useCopyItemMutation,
	useGetByIdToEditQuery,
	useLazyGetByIdToEditQuery,
	useExportManyMutation,
	useGetSumQuery,
	useGetOneQuery,
	useLazyGetAllQuery,
	useLazyGetByIdQuery,
	useLazyGetQuery,
	useGetQuery,
	useDeleteProductlistByKeyIdMutation,
	useGetSchemaQuery,
	useGetConfigQuery,
	useGetRouteQuery,
	// product hooks
	useCreateProductMutation,
	// File hooks
	useGetFilesQuery,
	useGetFileQuery,
	useUploadFileMutation,
	useDeleteFileMutation,
	useUpdateFileMutation,
} = commonApi;
