export type Section = { title: string; summary: string; pages: string[] };

export const sections: Section[] = [
	{
		title: 'Start',
		summary: 'Install Pear and run a program.',
		pages: ['introduction', 'install', 'first-program', 'tour'],
	},
	{
		title: 'Language basics',
		summary: 'Write values, functions, and files.',
		pages: ['syntax', 'variables', 'types', 'text', 'operators', 'conditions', 'loops', 'collections', 'functions', 'generics', 'modules'],
	},
	{
		title: 'Objects and ownership',
		summary: 'Give data a shape and an owner.',
		pages: ['classes', 'prototypes', 'ownership', 'destructors'],
	},
	{
		title: 'Safe programs',
		summary: 'Let the compiler find mistakes.',
		pages: ['errors', 'effects', 'replay', 'tasks', 'refinements', 'state-machines', 'models', 'annotations', 'testing'],
	},
	{
		title: 'Make a program',
		summary: 'Build tools, services, and apps.',
		pages: ['command-line-programs', 'network-services', 'desktop-programs', 'native-adapters', 'webassembly', 'editor', 'agents'],
	},
	{
		title: 'User interfaces',
		summary: 'Build a window with views and widgets.',
		pages: ['ui', 'ui/rendering', 'ui/state', 'ui/layout', 'ui/lists', 'ui/performance', 'ui/testing'],
	},
	{
		title: 'Standard library',
		summary: 'Find each function and its errors.',
		pages: [
			'std', 'std/values', 'std/datetime', 'std/builder', 'std/cli', 'std/concurrency', 'std/crypto', 'std/data', 'std/desktop', 'std/env',
			'std/files', 'std/json', 'std/maths', 'std/native', 'std/net', 'std/process', 'std/regex', 'std/secret', 'std/stream', 'std/temporal',
			'std/terminal', 'std/testing', 'std/ui',
		],
	},
	{
		title: 'Reference',
		summary: 'Look up a word, a code, or a flag.',
		pages: ['commands', 'json-output', 'diagnostics', 'keywords', 'performance', 'limits', 'glossary'],
	},
];

export const slugs = new Set(sections.flatMap(section => section.pages));

export function docSlug(pathname: string) {
	const slug = pathname.replace(/^\//, '');
	return slugs.has(slug) ? slug : null;
}
