<script lang="ts">
	import { blendModes } from '$lib/consts';
	import { cn } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		class: className,
		blendMode = "overlay",
		opacity = 1,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & {
		blendMode?: (typeof blendModes)[number];
		opacity?: number;
	} = $props();
</script>

<div {...restProps} style:opacity={opacity} style:--blend-mode={blendMode} class={cn('noise', className)}></div>

<style>
	.noise {
		user-select: none;
		/*z-index: 1000;*/
		pointer-events: none;
		position: absolute;
		inset: 0;
		background: url('/grain.svg');
		mix-blend-mode: var(--blend-mode);
		background-size: 800px 800px;
	}
</style>
