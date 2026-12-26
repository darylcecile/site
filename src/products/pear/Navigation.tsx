import { useEffect, useRef, useState } from 'react';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from '@ui-sdk/react/drawer';
import { ChevronRight, Menu, X } from 'lucide-react';
import DocLink from './DocLink';
import ThemeControl from './ThemeControl';
import { sections } from './nav';
import { pageBySlug } from './pages';

type NavigationProps = { current?: string; onNavigate?: () => void };

const sectionOf = (slug?: string) => sections.find(section => slug && section.pages.includes(slug))?.title ?? sections[0].title;

export function Navigation({ current, onNavigate }: NavigationProps) {
	const active = sectionOf(current);
	const [opened, setOpened] = useState([active]);
	const [lastActive, setLastActive] = useState(active);
	if (lastActive !== active) {
		setLastActive(active);
		setOpened(titles => titles.includes(active) ? titles : [...titles, active]);
	}

	return (
		<nav className="pear-nav" aria-label="Guide pages">
			{sections.map(({ title, pages }) => (
				<Collapsible
					key={title}
					open={opened.includes(title)}
					onOpenChange={open => setOpened(titles => open ? [...titles, title] : titles.filter(other => other !== title))}
				>
					<CollapsibleTrigger>{title}<ChevronRight aria-hidden="true" /></CollapsibleTrigger>
					<CollapsiblePanel>
						<ul>
							{pages.map(slug => (
								<li key={slug}>
									<DocLink href={`/${slug}`} aria-current={slug === current ? 'page' : undefined} onClick={onNavigate}>{pageBySlug.get(slug)?.title}</DocLink>
								</li>
							))}
						</ul>
					</CollapsiblePanel>
				</Collapsible>
			))}
		</nav>
	);
}

export function Sidebar({ current }: { current: string }) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const sidebar = ref.current;
		const link = sidebar?.querySelector<HTMLElement>('[aria-current="page"]');
		if (!sidebar || !link) return;
		const top = link.offsetTop - sidebar.scrollTop;
		if (top < 0 || top > sidebar.clientHeight - 48) sidebar.scrollTop = link.offsetTop - sidebar.clientHeight / 3;
	}, [current]);
	return <div className="pear-sidebar" ref={ref}><Navigation current={current} /></div>;
}

export function MobileNavigation({ current }: { current?: string }) {
	const [open, setOpen] = useState(false);
	return (
		<Drawer side="left" open={open} onOpenChange={setOpen}>
			<DrawerTrigger className="pear-icon-button pear-menu" aria-label="Open the menu"><Menu aria-hidden="true" /></DrawerTrigger>
			<DrawerBackdrop className="pear-backdrop" />
			<DrawerContent className="pear-drawer" initialFocus="content">
				<div className="pear-drawer-bar">
					<DrawerTitle>Pear guide</DrawerTitle>
					<DrawerClose className="pear-icon-button" aria-label="Close the menu"><X aria-hidden="true" /></DrawerClose>
				</div>
				<div className="pear-drawer-scroll"><Navigation current={current} onNavigate={() => setOpen(false)} /></div>
				<div className="pear-drawer-foot"><span>Theme</span><ThemeControl /></div>
			</DrawerContent>
		</Drawer>
	);
}
