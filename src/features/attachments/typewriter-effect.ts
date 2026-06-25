import { sleep } from "$lib/utils";
import { tick } from "svelte";
import type { Attachment } from "svelte/attachments";

export const typewriterEffect: Attachment<HTMLSpanElement> = (e) => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let cancelled = false;
		async function type() {
			if (cancelled) return;
			const CURSOR = '_';
			const MIN = 20,
				MAX = 120;
			const contentStore: string = e.textContent;

			e.style.opacity = '0';
			e.style.transition = 'opacity 1000ms ease';
			await tick();
			await tick();
			e.style.opacity = '1';
			e.textContent = CURSOR;
			await sleep(500);

			for (let i = 0; i < contentStore.length; i++) {
				if (cancelled) return;
				await sleep(MIN + Math.random() * (MAX - MIN));
				e.textContent =
					contentStore.slice(0, i + 1) + (i === contentStore.length - 1 ? '' : CURSOR);
			}
		}

		type();
		return () => {
			cancelled = true;
		};
	};
