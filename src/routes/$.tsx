import { Suspense } from 'react';
import { createFileRoute, lazyRouteComponent, notFound } from '@tanstack/react-router';
import { getCurrentProduct } from '@/lib/current-product';
import { productOrigin } from '@/lib/product-sites';

const PearDocsPage = lazyRouteComponent(() => import('@/products/pear/DocsPage'));

export const Route = createFileRoute('/$')({
	loader: async ({ params }) => {
		if (getCurrentProduct() !== 'pear') throw notFound();
		const { loadDoc, pageBySlug } = await import('@/products/pear/pages');
		const page = pageBySlug.get(params._splat ?? '');
		if (!page) throw notFound();
		await Promise.all([loadDoc(page.slug), PearDocsPage.preload?.()]);
		return page;
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { slug, description } = loaderData;
		const title = `${loaderData.title} — Pear`;
		const url = `${productOrigin('pear')}/${slug}`;
		return {
			meta: [
				{ title },
				{ name: 'description', content: description },
				{ property: 'og:title', content: title },
				{ property: 'og:description', content: description },
				{ property: 'og:url', content: url },
				{ name: 'twitter:title', content: title },
				{ name: 'twitter:description', content: description },
			],
			links: [
				{ rel: 'canonical', href: url },
				{ rel: 'alternate', type: 'text/markdown', href: `/${slug}.md` },
			],
		};
	},
	component: PearDocsRoute,
});

function PearDocsRoute() {
	const page = Route.useLoaderData();
	return <Suspense fallback={<main className="p-8" role="status">Loading…</main>}><PearDocsPage page={page} /></Suspense>;
}
