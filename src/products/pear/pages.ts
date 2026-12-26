import { use, type ComponentType } from 'react';
import type { MDXComponents } from 'mdx/types';
import { pages } from 'virtual:pear-pages';

export type PearPage = { slug: string; section: string; title: string; description: string };
export type Heading = { depth: 2 | 3; id: string; text: string };
type DocModule = { default: ComponentType<{ components?: MDXComponents }>; headings: Heading[] };

const modules = import.meta.glob<DocModule>('./docs/**/*.md', { query: '?doc' });

export const pageBySlug = new Map(pages.map(page => [page.slug, page]));

const loading = new Map<string, Promise<DocModule>>();
const loaded = new Map<string, DocModule>();

export function loadDoc(slug: string) {
	let promise = loading.get(slug);
	if (!promise) {
		promise = modules[`./docs/${slug}.md`]().then(doc => {
			loaded.set(slug, doc);
			return doc;
		}, error => {
			loading.delete(slug);
			throw error;
		});
		loading.set(slug, promise);
	}
	return promise;
}

/** A loaded page renders without suspending, so that the router finds the heading that a link points to. */
export function useDoc(slug: string) {
	return loaded.get(slug) ?? use(loadDoc(slug));
}

export function neighbours(slug: string) {
	const index = pages.findIndex(page => page.slug === slug);
	return { previous: pages[index - 1], next: pages[index + 1] };
}
