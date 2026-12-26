import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';
import { ArrowRight } from 'lucide-react';
import { lessons } from 'virtual:pear-home';
import DocLink from './DocLink';
import Example from './Example';
import HeroPear from './HeroPear';
import Shell from './Shell';
import { sections } from './nav';
import { pageBySlug } from './pages';

export default function Page() {
	return (
		<Shell>
			<main id="content" tabIndex={-1}>
				<section className="pear-hero">
					<div className="pear-hero-text">
						<h1>Pear checks your rules before your program runs.</h1>
						<p>Pear is a small programming language. This guide shows you all of it, one idea at a time.</p>
						<div className="pear-hero-actions">
							<DocLink className="pear-button" href="/first-program">Write your first program<ArrowRight aria-hidden="true" /></DocLink>
							<DocLink className="pear-text-link" href="/tour">See the language in 10 steps</DocLink>
						</div>
						<HeroPear />
					</div>
				</section>

				<section className="pear-lessons" aria-label="Pear examples">
					<Tabs defaultValue={lessons[0].label}>
						<TabsList aria-label="Examples">
							{lessons.map(({ label }) => <TabsTab key={label} value={label}>{label}</TabsTab>)}
						</TabsList>
						{lessons.map(({ label, text, example }) => (
							<TabsPanel key={label} value={label}>
								<p>{text}</p>
								<Example {...example} />
							</TabsPanel>
						))}
					</Tabs>
				</section>

				<section className="pear-map" id="guide">
					<h2>All pages</h2>
					{sections.map(({ title, summary, pages }) => (
						<div className="pear-map-section" key={title}>
							<div><h3>{title}</h3><p>{summary}</p></div>
							<ul>{pages.map(slug => <li key={slug}><DocLink href={`/${slug}`}>{pageBySlug.get(slug)?.title}</DocLink></li>)}</ul>
						</div>
					))}
				</section>

				<section className="pear-agents">
					<div>
						<h2>Give a page to your agent</h2>
						<p>Add <code>.md</code> to the address of a page to get its Markdown text. The file <a href="/llms.txt"><code>llms.txt</code></a> gives a list of all pages.</p>
					</div>
					<Example language="sh" code="curl https://pear.darylcecile.net/ownership.md" codeHtml="curl https://pear.darylcecile.net/ownership.md" />
				</section>
			</main>
		</Shell>
	);
}
