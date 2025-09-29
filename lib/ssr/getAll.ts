'use server';
type GetAllProps = {
	limit?: number;
	sort?: string;
	status?: string;
	path: string;
	page?: number;
	params?: any;
	categoryId?: any;
	subCategoryId?: any;
	filters?: any;
};
const BASE_URL = process.env.NEXT_PUBLIC_BACKEND;

async function getAll({
	limit = 9999,
	sort = '-createdAt',
	status = 'published',
	path,
	page = 1,
	categoryId = '',
	subCategoryId = '',
	filters=''
}: GetAllProps) {
	const token = process.env.NEXT_PUBLIC_TOKEN;

	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
	};

	if (token) {
		headers['authorization'] = `Bearer ${token}`; // Bearer prefix (adjust if not needed)
	}

	// Build query parameters
	const queryParams = new URLSearchParams({
		limit: limit.toString(),
		sort,
		categoryId,
		subCategoryId,
		page: page.toString(),
		...filters
	});

	// Always add the published status (assuming this is for published properties)
	queryParams.append('status', 'published');

	const api = `${BASE_URL}/${path}?${queryParams.toString()}`;
	// console.log('api::', api); // Debug log to see the URL

	const res = await fetch(api, {
		method: 'GET',
		next: { revalidate: 60 }, // ISR with 60-second revalidation
		headers,
	});

	if (!res.ok) {
		console.error(`Failed to fetch contents, Status: ${res.status}`);
		const errorText = await res.text();
		console.error('Error response:', errorText);
		return { doc: [] }; // Fallback to prevent crashes
	}

	const data = await res.json();
	// console.log('server data collection:', data);
	return data; // Expected format: { doc: [...] }
}

export default getAll;
