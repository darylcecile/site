import { Header } from '@/components/header/index';
import { NotesList } from '@/components/notes/NotesList';
import Link from '@/components/utils/Link';
import type { NoteListItem } from '@/lib/repo/notesRepo';

export default function HomePage({ notes, notesCount }: {
	notes: NoteListItem[];
	notesCount: number;
}) {
	return (
		<div>
			<Header />
			<div className='px-8'>
				<NotesList notes={notes} />
				<div className='max-w-2xl mx-auto w-full border-t border-border/50 mb-10 flex items-center justify-end'>
					<p className='text-sm pt-4'>
						Looking for more? <Link className='text-foreground/50 hover:underline underline-offset-2' href="/notes">View all {notesCount} notes</Link> →
					</p>
				</div>
			</div>
		</div>
	)
}
