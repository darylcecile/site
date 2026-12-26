import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Blockquote, Code, Nodes, Parent, Root } from 'mdast';
import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import yamlFront from 'yaml-front-matter';
import { sections } from '../src/products/pear/nav.ts';

export const docsDirectory = join(import.meta.dirname, '../src/products/pear/docs');

export type Heading = { depth: 2 | 3; id: string; text: string };
export type SearchEntry = { path: string; title: string; section: string; heading?: string; text: string; terms: string };
export type PearDoc = {
	slug: string;
	section: string;
	title: string;
	description: string;
	keywords: string[];
	source: string;
	body: string;
	tree: Root;
};

const parser = unified().use(remarkParse).use(remarkGfm);

export function readDoc(slug: string, section = ''): PearDoc {
	const source = readFileSync(join(docsDirectory, `${slug}.md`), 'utf8');
	const { __content, title, description, keywords = [] } = yamlFront.loadFront(source);
	if (!title || !description) throw new Error(`${slug}.md needs a title and a description`);
	const body = __content.trim();
	return { slug, section, title, description, keywords, source, body, tree: parser.parse(body) };
}

export function readDocs() {
	return sections.flatMap(section => section.pages.map(slug => readDoc(slug, section.title)));
}

/** Read `lang flag key="value"` from a fence. */
export function fenceInfo(node: Code) {
	const flags = new Set<string>();
	const values: Record<string, string> = {};
	for (const [, key, value] of (node.meta ?? '').matchAll(/([\w-]+)(?:="([^"]*)")?/g)) {
		if (value === undefined) flags.add(key);
		else values[key] = value;
	}
	return { language: node.lang ?? 'text', flags, values };
}

export type Example = { source: Code; result?: Code };

export const isResult = (node?: Nodes): node is Code => node?.type === 'code' && (node.lang === 'output' || node.lang === 'error');

export function examplesIn(tree: Root) {
	const examples: Example[] = [];
	visit(tree, (node: Nodes) => {
		if (!('children' in node)) return;
		(node.children as Nodes[]).forEach((child, index, siblings) => {
			if (child.type !== 'code' || isResult(child)) return;
			const next = siblings[index + 1];
			examples.push({ source: child, result: isResult(next) ? next : undefined });
		});
	});
	return examples;
}

export function createSlugger() {
	const seen = new Map<string, number>();
	return (text: string) => {
		const base = text.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s+/g, '-');
		const count = seen.get(base) ?? 0;
		seen.set(base, count + 1);
		return count ? `${base}-${count}` : base;
	};
}

export function headingsIn(tree: Root) {
	const slug = createSlugger();
	const headings: Heading[] = [];
	visit(tree, 'heading', node => {
		const text = toString(node);
		const id = slug(text);
		if (node.depth === 2 || node.depth === 3) headings.push({ depth: node.depth, id, text });
	});
	return headings;
}

export function searchEntries(doc: PearDoc): SearchEntry[] {
	const slug = createSlugger();
	const path = `/${doc.slug}`;
	const first: SearchEntry = { path, title: doc.title, section: doc.section, text: doc.description, terms: doc.keywords.join(' ') };
	const entries = [first];
	for (const node of doc.tree.children) {
		if (node.type === 'heading') {
			const heading = toString(node);
			entries.push({ path: `${path}#${slug(heading)}`, title: doc.title, section: doc.section, heading, text: '', terms: '' });
			continue;
		}
		const entry = entries[entries.length - 1];
		if (node.type === 'code') continue;
		visit(node, child => {
			if (child.type === 'paragraph' || child.type === 'tableCell') entry.text += ` ${toString(child)}`;
			if (child.type === 'inlineCode') entry.terms += ` ${child.value}`;
		});
	}
	return entries.map(entry => ({ ...entry, text: entry.text.replace(/\[!\w+\]/g, '').replace(/\s+/g, ' ').trim(), terms: entry.terms.trim() }));
}

const calloutPattern = /^\[!(NOTE|CAUTION|WARNING)\]\s*/;

export function remarkCallouts() {
	return (tree: Root) => visit(tree, 'blockquote', (node: Blockquote) => {
		const paragraph = node.children[0];
		const text = paragraph?.type === 'paragraph' && paragraph.children[0];
		if (!text || text.type !== 'text') return;
		const kind = calloutPattern.exec(text.value)?.[1];
		if (!kind) return;
		text.value = text.value.replace(calloutPattern, '');
		node.data = { hName: 'aside', hProperties: { kind: kind.toLowerCase() } };
	});
}

export type Highlight = (code: string, language: string) => string;

export function exampleProps({ source, result }: Example, highlight: Highlight) {
	const { language, flags, values } = fenceInfo(source);
	return {
		language,
		signature: flags.has('signature') || undefined,
		fileName: values.title,
		code: source.value,
		codeHtml: highlight(source.value, language),
		result: result?.value,
		resultKind: result?.lang as 'output' | 'error' | undefined,
	};
}

export function remarkExamples({ highlight }: { highlight: Highlight }) {
	return (tree: Root) => visit(tree, (node: Nodes) => {
		if (!('children' in node)) return;
		const parent = node as Parent;
		for (let index = 0; index < parent.children.length; index++) {
			const source = parent.children[index];
			if (source.type !== 'code' || isResult(source)) continue;
			const next = parent.children[index + 1];
			const result = isResult(next) ? next : undefined;
			parent.children.splice(index, result ? 2 : 1, {
				type: 'paragraph',
				children: [],
				data: { hName: 'figure', hProperties: exampleProps({ source, result }, highlight) },
			});
		}
	});
}

/** Split `home.md` into one lesson for each heading. */
export function homeLessons(highlight: Highlight) {
	const { tree } = readDoc('home');
	return tree.children.flatMap((node, index) => {
		if (node.type !== 'heading') return [];
		const [text, ...rest] = tree.children.slice(index + 1);
		const [example] = examplesIn({ type: 'root', children: rest });
		return [{ label: toString(node), text: toString(text), example: exampleProps(example, highlight) }];
	});
}
