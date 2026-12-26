export default function Mark({ className }: { className?: string }) {
	return (
		<svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
			<path className="pear-mark-body" d="M20 11.5c-4 0-5.7 2.7-6.2 6-.5 3.3-5.3 5-5.3 10.5C8.5 33.9 13.7 37 20 37s11.5-3.1 11.5-9c0-5.5-4.8-7.2-5.3-10.5-.5-3.3-2.2-6-6.2-6Z" />
			<path className="pear-mark-stem" d="M20 12c0-3.6.7-6 2.7-8.4" />
			<path className="pear-mark-leaf" d="M21.2 8.3c1.8-3.5 5.6-4.9 9.8-3.7-1.3 4-5.2 5.9-9.8 3.7Z" />
			<g className="pear-mark-spots"><circle cx="15.5" cy="28" r="1" /><circle cx="19.5" cy="32" r="1" /><circle cx="21" cy="25.5" r="1" /><circle cx="25.5" cy="30" r="1" /></g>
		</svg>
	);
}
