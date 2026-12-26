export type SearchEntry = { path: string; title: string; section: string; heading?: string; text: string; terms: string };

const words = (value: string) => value.toLowerCase().split(/[^\p{L}\p{N}_]+/u).filter(Boolean);

function wordScore(value: string, word: string, exact: number, prefix: number) {
	const parts = words(value);
	if (parts.includes(word)) return exact;
	return parts.some(part => part.startsWith(word)) ? prefix : 0;
}

/** Every word must match. A match in a title counts more than a match in the text. */
export function search(entries: SearchEntry[], query: string, limit = 12) {
	const wanted = words(query);
	if (!wanted.length) return [];
	return entries
		.map(entry => {
			let score = 0;
			for (const word of wanted) {
				const best = Math.max(
					wordScore(entry.heading ?? entry.title, word, entry.heading ? 70 : 100, entry.heading ? 45 : 60),
					entry.heading ? wordScore(entry.title, word, 20, 12) : 0,
					wordScore(entry.terms, word, 40, 25),
					wordScore(entry.text, word, 10, 5),
				);
				if (!best) return { entry, score: 0 };
				score += best;
			}
			return { entry, score };
		})
		.filter(({ score }) => score > 0)
		.sort((a, b) => b.score - a.score || Number(Boolean(a.entry.heading)) - Number(Boolean(b.entry.heading)))
		.slice(0, limit)
		.map(({ entry }) => entry);
}

/** Split a label so that the start of each matched word can be marked. */
export function matchSegments(label: string, query: string) {
	const wanted = words(query).map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
	if (!wanted.length) return [{ text: label, matched: false }];
	const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(${wanted.join('|')})`, 'giu');
	return label.split(pattern).map((text, index) => ({ text, matched: index % 2 === 1 })).filter(segment => segment.text);
}
