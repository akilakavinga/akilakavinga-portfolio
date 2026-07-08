<script module>
	let triggered = $state(false);

	export const toggleTheme = () => {
		triggered = true;
	};
</script>

<script lang="ts">
	import { mode, toggleMode } from 'mode-watcher';
	import type { Attachment } from 'svelte/attachments';
	import { sleep } from '$lib/utils';
	import { untrack } from 'svelte';
	import { Kbd } from '$lib/components/ui/kbd';

	const MS = 200;
	let isPressing = $state(false);

	const onkeyup = (e: KeyboardEvent) => {
		if (e.target && (e.target as HTMLElement).tagName !== 'BODY') {
			return;
		}

		isPressing = false;
		if (triggered) return;
		if (e.key.toLowerCase() !== 'd') return;
		triggered = true;
	};

	const onkeydown = (e: KeyboardEvent) => {
		if (e.target && (e.target as HTMLElement).tagName !== 'BODY') {
			return;
		}

		if (e.key.toLowerCase() !== 'd') return;
		isPressing = true;
	};

	const curtainAttach: Attachment<HTMLDivElement> = (e) => {
		async function changeTheme() {
			const curtainBG = untrack(() => (mode.current === 'dark' ? 'black' : 'black'));

			e.style.backgroundColor = curtainBG;
			e.style.opacity = '1';
			await sleep(MS);

			toggleMode();

			e.style.opacity = '0';
			await sleep(MS);

			e.style.backgroundColor = 'transparent';
			triggered = false;
		}

		if (triggered) {
			changeTheme();
		}
	};
</script>

<svelte:window {onkeyup} {onkeydown} />

<div {@attach curtainAttach} style:--t="{MS}ms" class="curtain"></div>

<!-- <pre
	class="fixed text-xs z-100 text-muted-foreground opacity-30 bottom-5 right-5">Press <Kbd
	  class={[isPressing && "bg-muted-foreground text-muted"]}
		>D</Kbd
	> to change theme</pre> -->

<style>
	:global(.curtain) {
		position: fixed;
		inset: 0;
		z-index: 2000;
		opacity: 0;
		pointer-events: none;
		user-select: none;
		transition: opacity var(--t) !important;
	}
</style>
