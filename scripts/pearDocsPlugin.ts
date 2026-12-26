import { compile } from '@mdx-js/mdx';
import type { Element, Root as HastRoot } from 'hast';
import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import { createCssVariablesTheme, createHighlighter, type Highlighter, type LanguageRegistration } from 'shiki';
import { visit } from 'unist-util-visit';
import type { Plugin } from 'vite';
import {
	createSlugger, docsDirectory, headingsIn, homeLessons, readDoc, readDocs, remarkCallouts, remarkExamples, searchEntries, type Highlight,
} from './pearDocs.ts';
import pearGrammar from '../src/lib/shiki/pear.tmLanguage.json' with { type: 'json' };

const virtualModules = ['virtual:pear-pages', 'virtual:pear-home', 'virtual:pear-search'];
const theme = createCssVariablesTheme({ name: 'pear', variablePrefix: '--pear-code-', fontStyle: false });
theme.tokenColors?.push({ scope: ['keyword.operator'], settings: { foreground: 'var(--pear-code-token-punctuation)' } });

let highlighterPromise: Promise<Highlighter> | undefined;

async function getHighlight(): Promise<Highlight> {
	highlighterPromise ??= createHighlighter({
		themes: [theme],
		langs: [{ ...pearGrammar, name: 'pear' } as LanguageRegistration, 'bash', 'json', 'c'],
	});
	const highlighter = await highlighterPromise;
	return (code, language) => {
		const name = language === 'sh' ? 'bash' : language;
		return highlighter.codeToHtml(code, {
			lang: highlighter.getLoadedLanguages().includes(name) ? name : 'text',
			theme: 'pear',
			structure: 'inline',
		});
	};
}

function rehypeHeadingIds() {
	return (tree: HastRoot) => {
		const slug = createSlugger();
		visit(tree, 'element', (node: Element) => {
			if (/^h[1-6]$/.test(node.tagName)) node.properties.id = slug(toString(node));
		});
	};
}

export async function compilePearDoc(slug: string) {
	const doc = readDoc(slug);
	const highlight = await getHighlight();
	const output = await compile(doc.body, {
		format: 'md',
		remarkPlugins: [remarkGfm, remarkCallouts, [remarkExamples, { highlight }]],
		rehypePlugins: [rehypeHeadingIds],
	});
	return `${output}\nexport const headings = ${JSON.stringify(headingsIn(doc.tree))};\n`;
}

export function pearDocsPlugin(): Plugin {
	return {
		name: 'pear-docs',
		enforce: 'pre',
		resolveId: id => virtualModules.includes(id) ? `\0${id}` : undefined,
		async load(id) {
			if (id === '\0virtual:pear-pages') {
				const pages = readDocs().map(({ slug, section, title, description }) => ({ slug, section, title, description }));
				return `export const pages = ${JSON.stringify(pages)};`;
			}
			if (id === '\0virtual:pear-home') return `export const lessons = ${JSON.stringify(homeLessons(await getHighlight()))};`;
			if (id === '\0virtual:pear-search') return `export const entries = ${JSON.stringify(readDocs().flatMap(searchEntries))};`;
			const [file, query] = id.split('?');
			if (query !== 'doc' || !file.startsWith(docsDirectory)) return;
			this.addWatchFile(file);
			return compilePearDoc(file.slice(docsDirectory.length + 1, -'.md'.length));
		},
		hotUpdate({ file, modules }) {
			if (!file.startsWith(docsDirectory)) return;
			const virtual = virtualModules.map(id => this.environment.moduleGraph.getModuleById(`\0${id}`)).filter(module => !!module);
			return [...modules, ...virtual];
		},
	};
}
