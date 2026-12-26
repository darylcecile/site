import { useMemo, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@ui-sdk/react/command';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogShortcut, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { FileText, Hash, Search as SearchIcon } from 'lucide-react';
import { pageBySlug } from './pages';
import { matchSegments, search, type SearchEntry } from './searchIndex';

const suggested: SearchEntry[] = ['first-program', 'tour', 'ownership', 'errors', 'std', 'diagnostics'].flatMap(slug => {
	const page = pageBySlug.get(slug);
	return page ? [{ path: `/${slug}`, title: page.title, section: page.section, text: page.description, terms: '' }] : [];
});

const loadEntries = () => import('virtual:pear-search').then(module => module.entries);

export default function Search() {
	const navigate = useNavigate();
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState('');
	const [entries, setEntries] = useState<SearchEntry[]>();
	const [failed, setFailed] = useState(false);
	const results = useMemo(() => query.trim() ? search(entries ?? [], query) : suggested, [entries, query]);

	function load() {
		if (!entries) loadEntries().then(setEntries, () => setFailed(true));
	}

	return (
		<Dialog
			open={open}
			onOpenChange={next => {
				setOpen(next);
				if (next) {
					setQuery('');
					setFailed(false);
					load();
				}
			}}
		>
			<DialogTrigger className="pear-search-trigger" shortcut="mod+k" aria-label="Search the guide" onPointerEnter={load}>
				<SearchIcon aria-hidden="true" />
				<span>Search the guide</span>
				<DialogShortcut aria-hidden="true" />
			</DialogTrigger>
			<DialogBackdrop className="pear-backdrop" />
			<DialogContent className="pear-search">
				<DialogTitle className="pear-sr-only">Search the guide</DialogTitle>
				<Command
					filter={false}
					query={query}
					onQueryChange={setQuery}
					onAction={path => {
						const [slug, hash] = path.slice(1).split('#');
						setOpen(false);
						navigate({ to: '/$', params: { _splat: slug }, hash });
					}}
				>
					<div className="pear-search-field">
						<SearchIcon aria-hidden="true" />
						<CommandInput aria-label="Search the guide" placeholder="Type a word, a function, or a code such as P201" />
						<DialogClose className="pear-search-close">Close</DialogClose>
					</div>
					<CommandEmpty className="pear-search-empty">
						{!query.trim() ? null
							: failed ? 'The search data did not load. Close this window and try again.'
								: entries ? `No page contains “${query}”. Try a shorter word.` : 'Loading…'}
					</CommandEmpty>
					<CommandList className="pear-search-list">
						{results.map(entry => (
							<CommandItem key={entry.path} value={entry.path} label={entry.heading ?? entry.title}>
								{entry.heading ? <Hash aria-hidden="true" /> : <FileText aria-hidden="true" />}
								<span className="pear-search-text">
									<span className="pear-search-title">
										{matchSegments(entry.heading ?? entry.title, query).map((segment, index) =>
											segment.matched ? <mark key={index}>{segment.text}</mark> : segment.text)}
									</span>
									<span className="pear-search-detail">{entry.heading ? `${entry.section} / ${entry.title}` : entry.text}</span>
								</span>
							</CommandItem>
						))}
					</CommandList>
				</Command>
			</DialogContent>
		</Dialog>
	);
}
