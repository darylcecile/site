import { useEffect, useState } from 'react';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import { ChevronRight } from 'lucide-react';
import type { Heading } from './pages';

function useCurrentHeading(headings: Heading[]) {
	const [current, setCurrent] = useState<string>();
	useEffect(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			const passed = headings.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 140);
			const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
			setCurrent((atEnd ? headings.at(-1) : passed.at(-1))?.id);
		};
		const schedule = () => {
			frame ||= requestAnimationFrame(update);
		};
		update();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
		};
	}, [headings]);
	return current;
}

function HeadingLinks({ headings, current, onNavigate }: { headings: Heading[]; current?: string; onNavigate?: () => void }) {
	return (
		<ul>
			{headings.map(({ id, text, depth }) => (
				<li key={id} data-depth={depth}><a href={`#${id}`} aria-current={id === current ? 'location' : undefined} onClick={onNavigate}>{text}</a></li>
			))}
		</ul>
	);
}

export function TableOfContents({ headings }: { headings: Heading[] }) {
	const current = useCurrentHeading(headings);
	if (headings.length < 2) return null;
	return <nav className="pear-contents" aria-label="On this page"><p>On this page</p><HeadingLinks headings={headings} current={current} /></nav>;
}

export function MobileContents({ headings }: { headings: Heading[] }) {
	const [open, setOpen] = useState(false);
	if (headings.length < 2) return null;
	return (
		<Collapsible className="pear-mobile-contents" open={open} onOpenChange={setOpen}>
			<CollapsibleTrigger>On this page<ChevronRight aria-hidden="true" /></CollapsibleTrigger>
			<CollapsiblePanel><nav aria-label="On this page"><HeadingLinks headings={headings} onNavigate={() => setOpen(false)} /></nav></CollapsiblePanel>
		</Collapsible>
	);
}
