import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Check, Copy } from 'lucide-react';

type CopyButtonProps = { text: string | (() => Promise<string>); label: string; children?: ReactNode; className?: string };

export default function CopyButton({ text, label, children, className }: CopyButtonProps) {
	const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);

	async function copy() {
		clearTimeout(timer.current);
		try {
			if (typeof text === 'string') await navigator.clipboard.writeText(text);
			else {
				// Safari accepts a delayed copy only when the clipboard receives the promise itself.
				const blob = text().then(value => new Blob([value], { type: 'text/plain' }));
				await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
			}
			setStatus('copied');
		} catch {
			setStatus('failed');
		}
		timer.current = setTimeout(() => setStatus('idle'), 2500);
	}

	return (
		<>
			<Button className={className} onClick={copy} aria-label={children ? undefined : label} title={children ? undefined : label}>
				{status === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
				{children}
			</Button>
			<span className="pear-sr-only" role="status">{status === 'copied' ? 'Copied.' : status === 'failed' ? 'The browser did not copy the text.' : ''}</span>
		</>
	);
}
