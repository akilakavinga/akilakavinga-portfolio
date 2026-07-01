<script lang="ts">
	import { resolve } from '$app/paths';
	import { cn } from '$lib/utils';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	let tag: HTMLSpanElement | undefined = $state();
	let { textShadowColor, children, href, class: className, ...restProps }: HTMLAnchorAttributes & {
	  textShadowColor?: string
	} = $props();

	const innerText = $derived(tag ? tag.innerText : '');
</script>

<span class="hidden select-none pointer-events-none" aria-hidden="true" bind:this={tag}>{@render children?.()}</span>

<a
	class={cn("text-muted-foreground transition-colors hover:text-foreground flex relative overflow-clip", className)}
	{...restProps}
	href={resolve(href as `/#${string}`)}
>
	{#each innerText.split('') as letter, i (i + letter)}
		<span class="stagger" style:--shadow-color={textShadowColor} style:--n={i}>
			{letter}
		</span>
	{/each}
</a>

<style>
	a {
		.stagger {
			--duration: 500ms;
			text-shadow: 0 3ex 0 var(--shadow-color, var(--color-foreground));
			transition: transform var(--duration) cubic-bezier(0.23, 1, 0.32, 1)
				calc((var(--duration) * 0.01) * var(--n));
		}
		&:hover > .stagger {
			transform: translateY(calc(1.5rem * -1));
		}
	}
</style>
