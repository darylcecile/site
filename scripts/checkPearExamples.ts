/**
 * Runs every example in the Pear documentation with a real Pear compiler.
 *
 *   PEAR_BIN=/path/to/pear bun run scripts/checkPearExamples.ts [slug…] [--update]
 *
 * `--update` fills each empty result block with the real result.
 *
 * `--update` writes the result of each example that has an empty result.
 *
 * Fence flags: `module` and `norun` only check, `test` runs `pear test`, `check` compares proof output,
 * `run` expects a runtime failure, `signature` is not a program, and `sh run` runs the commands.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { docsDirectory, examplesIn, fenceInfo, readDoc } from './pearDocs.ts';
import { sections } from '../src/products/pear/nav.ts';

const pear = process.env.PEAR_BIN ?? Bun.which('pear');
if (!pear) {
	console.error('Set PEAR_BIN to a Pear compiler.');
	process.exit(2);
}

const options = process.argv.slice(2);
const update = options.includes('--update');
const selected = options.filter(option => !option.startsWith('--'));
const slugs = selected.length ? selected : sections.flatMap(section => section.pages);
const unescape = (value: string) => value.replaceAll('\\n', '\n');
let checked = 0;
let failures = 0;

for (const slug of slugs) {
	const doc = readDoc(slug);
	const directory = mkdtempSync(join(tmpdir(), 'pear-docs-'));
	const bin = join(directory, '.bin');
	mkdirSync(bin);
	Bun.spawnSync(['ln', '-s', pear, join(bin, 'pear')]);
	const env = { ...process.env, PATH: [bin, process.env.PATH].join(delimiter), HOME: directory };
	const updates: { from: string; to: string }[] = [];

	for (const { source, result } of examplesIn(doc.tree)) {
		const { language, flags, values } = fenceInfo(source);
		const file = values.title ?? 'main.pr';
		if ((language !== 'pear' && !values.title && !flags.has('run')) || flags.has('signature')) continue;
		if (language !== 'sh') {
			mkdirSync(dirname(join(directory, file)), { recursive: true });
			writeFileSync(join(directory, file), `${source.value}\n`);
			if (language !== 'pear') continue;
		}

		const checkOnly = flags.has('module') || flags.has('norun') || !result || flags.has('check') || (result.lang === 'error' && !flags.has('run'));
		const command = language === 'sh'
			? ['bash', '-c', source.value]
			: [pear, flags.has('test') ? 'test' : checkOnly ? 'check' : 'run', '-I', '.', file, ...(values.args ? ['--', ...values.args.split(' ')] : [])];
		const { status, stdout, stderr } = spawnSync(command[0], command.slice(1), {
			cwd: directory, env, encoding: 'utf8', input: unescape(values.stdin ?? ''), timeout: 120_000,
		});
		const actual = `${stdout}${stderr}`.replaceAll('\r', '').trimEnd().split('\n').map(line => line.trimEnd()).join('\n');
		const expectedStatus = Number(values.exit ?? (result?.lang !== 'error' ? 0 : flags.has('run') || flags.has('test') ? 4 : 1));
		const compare = result && !flags.has('module') && !flags.has('norun');
		checked++;
		const problems: string[] = [];
		if (status !== expectedStatus) problems.push(`exit ${status}, expected ${expectedStatus}`);
		if (compare && actual !== result.value) {
			if (update && !result.value && status === expectedStatus && result.position) {
				const { start, end } = result.position;
				const from = doc.body.slice(start.offset, end.offset);
				updates.push({ from: `${source.value}\n\`\`\`\n\n${from}`, to: `${source.value}\n\`\`\`\n\n\`\`\`${result.lang}\n${actual}\n\`\`\`` });
			} else problems.push(`output differs\n--- expected\n${result.value}\n--- actual`);
		}
		if (problems.length) {
			failures++;
			console.error(`\n✗ ${slug}.md:${source.position?.start.line} ${file}: ${problems.join('; ')}\n${actual}`);
		}
	}
	if (updates.length) {
		let text = doc.source;
		for (const { from, to } of updates) {
			if (!text.includes(from)) {
				console.error(`! ${slug}.md: could not update a result`);
				failures++;
			}
			text = text.replace(from, () => to);
		}
		writeFileSync(join(docsDirectory, `${slug}.md`), text);
		console.log(`${slug}.md: updated ${updates.length} result(s)`);
	}
	rmSync(directory, { recursive: true, force: true });
}

console.log(`${checked} examples checked, ${failures} failed.`);
process.exit(failures ? 1 : 0);
