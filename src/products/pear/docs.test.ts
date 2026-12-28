import { describe, expect, test } from 'bun:test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Nodes, Paragraph } from 'mdast';
import { toString } from 'mdast-util-to-string';
import { visit } from 'unist-util-visit';
import { docsDirectory, headingsIn, readDoc, readDocs, searchEntries } from '../../../scripts/pearDocs';
import { slugs } from './nav';
import { search } from './searchIndex';
import { toMarkdown } from './toMarkdown';

const docs = readDocs();
const allDocs = [...docs, readDoc('home')];

describe('pages', () => {
	test('every source file is in the navigation', () => {
		const files = readdirSync(docsDirectory, { recursive: true, encoding: 'utf8' })
			.filter(file => file.endsWith('.md')).map(file => file.slice(0, -'.md'.length));
		expect(files.filter(file => file !== 'home').sort()).toEqual([...slugs].sort());
	});

	test('no page has the address of a portfolio route', () => {
		const routes = readdirSync(join(import.meta.dirname, '../../routes')).map(file => file.replaceAll('[.]', '\0').split('.')[0].replaceAll('\0', '.'));
		expect([...slugs].filter(slug => routes.includes(slug.split('/')[0]))).toEqual([]);
	});

	test('internal links and their anchors resolve', () => {
		const anchors = new Map(docs.map(doc => [doc.slug, new Set(headingsIn(doc.tree).map(({ id }) => id))]));
		const broken: string[] = [];
		for (const doc of allDocs) {
			visit(doc.tree, 'link', ({ url }) => {
				if (/^(https?:|\/llms)/.test(url)) return;
				const [path, hash] = url.split('#');
				const target = anchors.get(path ? path.slice(1) : doc.slug);
				if (!target || (hash && !target.has(hash))) broken.push(`${doc.slug}: ${url}`);
			});
		}
		expect(broken).toEqual([]);
	});
});

describe('search', () => {
	const entries = docs.flatMap(searchEntries);
	test.each([
		['P201', '/diagnostics#p201'],
		['sha256', '/std/crypto'],
		['ownership', '/ownership'],
		['refinement', '/refinements'],
		['rendering model', '/ui/rendering'],
		['frame timing', '/ui/performance'],
		['std.ui', '/std/ui'],
	])('%s finds %s first', (query, path) => {
		expect(search(entries, query)[0]?.path).toBe(path);
	});

	test('every word must match', () => {
		expect(search(entries, 'ownership zzzz')).toEqual([]);
	});
});

test('Markdown for agents has absolute links, and code does not change', () => {
	const markdown = toMarkdown([
		'---', 'title: Tasks', "description: 'Do work.'", '---', '', 'Read [errors](/errors#catch).', '',
		'```pear title="a.pr" norun', 'let link = "[x](/errors)"', '```',
	].join('\n'));
	expect(markdown).toBe([
		'# Tasks', '', '> Do work.', '', 'Read [errors](https://pear.darylcecile.net/errors.md#catch).', '',
		'```pear title="a.pr"', 'let link = "[x](/errors)"', '```', '',
	].join('\n'));
});

describe('Simplified Technical English', () => {
	const sentences = allDocs.flatMap(doc => {
		const found: { slug: string; text: string; limit: number }[] = [];
		const add = (text: string, limit: number) => {
			for (const sentence of text.replace(/\[!\w+\]/g, '').split(/(?<=[.!?:])\s+/)) found.push({ slug: doc.slug, text: sentence, limit });
		};
		add(doc.description, 25);
		(function walk(node: Nodes, ordered: boolean) {
			if (node.type === 'paragraph') add(prose(node), ordered ? 20 : 25);
			else if ('children' in node) node.children.forEach(child => walk(child, ordered || (node.type === 'list' && Boolean(node.ordered))));
		})(doc.tree, false);
		return found;
	});

	test('sentences are short', () => {
		expect(sentences.filter(({ text, limit }) => text.split(/\s+/).filter(word => /\w/.test(word)).length > limit).map(({ slug, text }) => `${slug}: ${text}`)).toEqual([]);
	});

	test('sentences have no contractions or words that are not approved', () => {
		const pattern = /\b\w+(?:n['’]t|['’](?:re|ve|ll|d))\b|\b(?:it|that|there|what|let)['’]s\b|\b(?:utili[sz]e|ensure|should|may|via|simply|just|please|leverage|e\.g|i\.e|etc)\b/i;
		expect(sentences.filter(({ text }) => pattern.test(text)).map(({ slug, text }) => `${slug}: ${text}`)).toEqual([]);
	});
});

/** The text of a paragraph. Each piece of code counts as one word. */
function prose(paragraph: Paragraph) {
	return paragraph.children.map(child => child.type === 'inlineCode' ? 'code' : toString(child)).join('');
}
