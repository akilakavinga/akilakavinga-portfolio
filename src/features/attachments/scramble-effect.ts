// scramble-effect.ts
import { sleep } from '$lib/utils';
import type { Attachment } from 'svelte/attachments';

const DELAY_MS = 45;
const alphabet = 'abcdefghijklmnopqrstuvwxyz' as const;
const numbers = '0123456789' as const;
const misc = '#$%&' as const;
const characters = [...alphabet, ...numbers, ...misc];
const characterSet = new Set(characters);

const shuffle = <T>(array: T[]) => {
	const cloned = [...array];
	for (let i = cloned.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[cloned[i], cloned[j]] = [cloned[j], cloned[i]];
	}
	return cloned;
};

function getRandomChar() {
	return characters[Math.floor(Math.random() * characters.length)];
}

function render(source: string, pending: Set<number>) {
	let result = '';
	for (let i = 0; i < source.length; i++) {
		result += pending.has(i) ? getRandomChar() : source[i];
	}
	return result;
}

async function scramble(e: HTMLSpanElement, from: string, pending: Set<number>, isCancelled: () => boolean) {
	const eligible = [];
	for (let i = 0; i < from.length; i++) {
		if (characterSet.has(from[i].toLowerCase())) eligible.push(i);
	}

	for (const idx of shuffle(eligible)) {
		if (isCancelled()) return;
		pending.add(idx);
	}

	while (!isCancelled()) {
		e.textContent = render(from, pending);
		await sleep(DELAY_MS);
	}
}

async function descramble(e: HTMLSpanElement, to: string, pending: Set<number>, isCancelled: () => boolean) {

	while (pending.size > 0) {
		if (isCancelled()) return;
		e.textContent = render(to, pending);
		const indices = [...pending];
		pending.delete(indices[Math.floor(Math.random() * indices.length)]);
		await sleep(DELAY_MS);
	}

	if (!isCancelled()) e.textContent = to;
}

export const scrambleEffect: Attachment<HTMLSpanElement> = (e) => {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const originalContent = e.textContent;
	const pending = new Set<number>()

	let runId = 0;

	function run() {
		const id = ++runId;
		scramble(e, originalContent, pending, () => runId !== id);
	}

	function reset() {
		const id = ++runId;
		descramble(e, originalContent, pending, () => runId !== id);
	}

	e.addEventListener('mouseenter', run);
	e.addEventListener('mouseleave', reset);

	return () => {
		++runId;
		e.removeEventListener('mouseenter', run);
		e.removeEventListener('mouseleave', reset);
	};
};
