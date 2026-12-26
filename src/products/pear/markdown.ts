import { pages } from 'virtual:pear-pages';
import { description } from './meta';
import { sections } from './nav';
import { origin, toMarkdown } from './toMarkdown';

const sources = import.meta.glob<string>('./docs/**/*.md', { query: '?raw', import: 'default', eager: true });

function pageList() {
	return sections.map(section => {
		const links = section.pages.map(slug => {
			const page = pages.find(candidate => candidate.slug === slug);
			return `- [${page?.title}](${origin}/${slug}.md): ${page?.description}`;
		});
		return `## ${section.title}\n\n${links.join('\n')}\n`;
	}).join('\n');
}

const docMarkdown = (slug: string) => toMarkdown(sources[`./docs/${slug}.md`]);

function render(pathname: string) {
	if (pathname === '/llms.txt') {
		return `# Pear\n\n> ${description}\n\nAdd \`.md\` to the address of a page to get its Markdown text. The file ${origin}/llms-full.txt contains all pages.\n\n${pageList()}`;
	}
	if (pathname === '/llms-full.txt') return pages.map(page => docMarkdown(page.slug)).join('\n---\n\n');
	if (pathname === '/index.md') return `${docMarkdown('home')}\n${pageList()}`;
	const slug = pathname.slice(1, -'.md'.length);
	return pages.some(page => page.slug === slug) ? docMarkdown(slug) : null;
}

export const isMarkdownPath = (pathname: string) => pathname.endsWith('.md') || pathname === '/llms.txt' || pathname === '/llms-full.txt';

export function markdownResponse(request: Request) {
	const { pathname } = new URL(request.url);
	const type = pathname.endsWith('.md') ? 'text/markdown' : 'text/plain';
	if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Use GET.\n', { status: 405, headers: { Allow: 'GET, HEAD' } });
	const text = render(pathname);
	const headers = new Headers({ 'Content-Type': `${text === null ? 'text/plain' : type}; charset=utf-8`, 'X-Content-Type-Options': 'nosniff' });
	if (text === null) return new Response(`This page does not exist. See ${origin}/llms.txt for a list of all pages.\n`, { status: 404, headers });
	headers.set('Cache-Control', 'public, max-age=300');
	if (pathname.endsWith('.md')) headers.set('Link', `<${origin}${pathname === '/index.md' ? '/' : pathname.slice(0, -'.md'.length)}>; rel="canonical"`);
	return new Response(request.method === 'HEAD' ? null : text, { headers });
}
