import { Suspense, type ComponentProps, type ReactNode } from 'react';
import type { MDXComponents } from 'mdx/types';
import { ArrowLeft, ArrowRight, FileText, Link2 } from 'lucide-react';
import CopyButton from './CopyButton';
import DocLink from './DocLink';
import Example, { type ExampleProps } from './Example';
import { Sidebar } from './Navigation';
import Shell from './Shell';
import { MobileContents, TableOfContents } from './TableOfContents';
import { neighbours, useDoc, type PearPage } from './pages';

const calloutLabels: Record<string, string> = { note: 'Note', caution: 'Caution', warning: 'Warning' };

function heading(Tag: 'h2' | 'h3' | 'h4') {
	return function Heading({ id, children }: ComponentProps<'h2'>) {
		return <Tag id={id}>{children}<a className="pear-anchor" href={`#${id}`} aria-label="Link to this section"><Link2 aria-hidden="true" /></a></Tag>;
	};
}

const components: MDXComponents = {
	a: DocLink,
	h2: heading('h2'),
	h3: heading('h3'),
	h4: heading('h4'),
	figure: props => <Example {...props as unknown as ExampleProps} />,
	aside: ({ kind, children }: { kind: string; children?: ReactNode }) => (
		<aside className="pear-callout" data-kind={kind}><p className="pear-callout-label">{calloutLabels[kind]}</p>{children}</aside>
	),
	table: ({ children }) => <div className="pear-table" role="region" aria-label="Table" tabIndex={0}><table>{children}</table></div>,
};

/** The diagnostics page is the explanation, so its examples do not link to it. */
const diagnosticsComponents: MDXComponents = { ...components, figure: props => <Example {...props as unknown as ExampleProps} explained /> };

function Article({ page }: { page: PearPage }) {
	const { default: Content, headings } = useDoc(page.slug);
	return (
		<>
			<main id="content" className="pear-article" tabIndex={-1}>
				<PageHeader page={page} />
				<MobileContents headings={headings} />
				<div className="pear-prose"><Content components={page.slug === 'diagnostics' ? diagnosticsComponents : components} /></div>
				<PageLinks slug={page.slug} />
			</main>
			<TableOfContents headings={headings} />
		</>
	);
}

function PageHeader({ page }: { page: PearPage }) {
	const markdown = `/${page.slug}.md`;
	return (
		<header className="pear-page-header">
			<h1>{page.title}</h1>
			<p>{page.description}</p>
			<div className="pear-page-actions">
				<CopyButton
					className="pear-quiet-button"
					label="Copy as Markdown"
					text={async () => {
						const response = await fetch(markdown);
						if (!response.ok) throw new Error(`${response.status}`);
						return response.text();
					}}
				>
					Copy as Markdown
				</CopyButton>
				<a className="pear-quiet-button" href={markdown}><FileText aria-hidden="true" />View as Markdown</a>
			</div>
		</header>
	);
}

function PageLinks({ slug }: { slug: string }) {
	const { previous, next } = neighbours(slug);
	return (
		<nav className="pear-page-links" aria-label="Previous and next pages">
			{previous && <DocLink href={`/${previous.slug}`} rel="prev"><span><ArrowLeft aria-hidden="true" />Previous</span>{previous.title}</DocLink>}
			{next && <DocLink href={`/${next.slug}`} rel="next"><span>Next<ArrowRight aria-hidden="true" /></span>{next.title}</DocLink>}
		</nav>
	);
}

export default function DocsPage({ page }: { page: PearPage }) {
	return (
		<Shell current={page.slug}>
			<div className="pear-layout">
				<Sidebar current={page.slug} />
				<Suspense fallback={<main id="content" className="pear-article" role="status">Loading…</main>}><Article key={page.slug} page={page} /></Suspense>
			</div>
		</Shell>
	);
}
