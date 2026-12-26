export const origin = 'https://pear.darylcecile.net';

/** Make internal links absolute, and send readers of Markdown to more Markdown. Fenced code stays the same. */
export function toMarkdown(source: string) {
	const [, front, body] = /^---\n([\s\S]*?)\n---\n+([\s\S]*)$/.exec(source) ?? [];
	const field = (name: string) => new RegExp(`^${name}: (.*)$`, 'm').exec(front)?.[1].replace(/^(['"])(.*)\1$/, '$2') ?? '';
	let fenced = false;
	const lines = body.trimEnd().split('\n').map(line => {
		const fence = /^\s*```(.*)$/.exec(line);
		if (fence) {
			fenced = !fenced;
			const title = /title="[^"]*"/.exec(fence[1])?.[0];
			return line.replace(fence[1], [fence[1].split(' ')[0], title].filter(Boolean).join(' '));
		}
		return fenced ? line : line.replace(/\]\(\/([\w/-]*)(#[\w-]+)?\)/g, (_, slug, hash = '') => `](${origin}/${slug || 'index'}.md${hash})`);
	});
	return `# ${field('title')}\n\n> ${field('description')}\n\n${lines.join('\n')}\n`;
}
