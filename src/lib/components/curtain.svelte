<script lang="ts">
	import { mode, setMode, toggleMode } from 'mode-watcher';
	import { Kbd } from './ui/kbd';
	import type { Attachment } from 'svelte/attachments';
	import { sleep } from '$lib/utils';
	import { untrack } from 'svelte';

	const MS = 1000;
	let triggered = $state(false);
	let isPressing = $state(false);

	const onkeyup = (e: KeyboardEvent) => {
		isPressing = false;
		if (triggered) return;
		if (e.key.toLowerCase() !== 'd') return;
		triggered = true;
	};

	const onkeydown = (e: KeyboardEvent) => {
		if (e.key.toLowerCase() !== 'd') return;
		isPressing = true;
	};

	const curtainAttach: Attachment<HTMLDivElement> = (e) => {
		async function changeTheme() {
			const curtainBG = untrack(() => (mode.current === 'dark' ? 'white' : 'black'));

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
<pre
	class="absolute text-sm text-muted-foreground opacity-70 bottom-5 right-5">Press <Kbd
	  class={[isPressing && "bg-muted-foreground text-muted"]}
		>D</Kbd
	> to change theme</pre>

<style>
	:global(.curtain) {
		position: absolute;
		inset: 0;
		z-index: 1000;
		opacity: 0;
		pointer-events: none;
		user-select: none;
		transition: opacity var(--t) !important;
	}
</style>
