import { error } from '@sveltejs/kit';
import { landingPage, landingPages } from '$lib/data/landing-pages';
import type { EntryGenerator, PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const page = landingPage(params.slug);
	if (!page) {
		throw error(404, 'Page not found');
	}
	return { landing: page };
};

export const entries: EntryGenerator = () => landingPages().map((page) => ({ slug: page.slug }));
