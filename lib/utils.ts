import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function getIdFromSlug(slug: string) {
	let id: string | null = null;
	let slugText = slug;

	if (slug.includes('_')) {
		const [slugPart, idPart] = slug.split('_');
		slugText = slugPart;
		id = idPart;
	}

	return { slug: slugText, id };
}
