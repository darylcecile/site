import type { ReactNode } from 'react';
import DocLink from './DocLink';
import Mark from './Mark';
import { repository } from './meta';
import { MobileNavigation } from './Navigation';
import Search from './Search';
import ThemeControl from './ThemeControl';

export default function Shell({ current, children }: { current?: string; children: ReactNode }) {
	return (
		<div className="pear-site">
			<a className="pear-skip" href="#content">Go to the content</a>
			<header className="pear-header">
				<MobileNavigation current={current} />
				<DocLink className="pear-brand" href="/" aria-label="Pear home page"><Mark /><span>Pear</span></DocLink>
				<Search />
				<div className="pear-header-theme"><ThemeControl /></div>
			</header>
			{children}
			<footer className="pear-footer">
				<p>This guide uses Simplified Technical English. The words are short and each word has one meaning.</p>
				<nav aria-label="More links">
					<DocLink href="/glossary">Glossary</DocLink>
					<a href="/llms.txt">Pages for agents</a>
					<a href={repository}>Pear on GitHub</a>
					<a href="https://darylcecile.net">Made by Daryl Cecile</a>
				</nav>
			</footer>
		</div>
	);
}
