<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		class: className,
		children,
		child,
		...restProps
	}: HTMLAttributes<Element> & { child?: Snippet<[]> } = $props();
</script>

<section class={className} {...restProps}>
	<div class="space"></div>
	{#if child}
		{@render child()}
	{:else}
		<div class="content">
			{@render children?.()}
		</div>
	{/if}
	<div class="space"></div>
</section>

<style>
	.space {
		width: 2rem;
	}
	.content {
  	border-inline-width: 1px;
  	position: relative;
		height: 100%;
		flex: 1;
		padding: 1rem 2rem;
		max-width: 1440px;
		margin-inline: auto;
	}
	section {
		--bw: 2px;
		border-style: solid;
		border-inline-width: var(--bw);
		border-color: var(--color-border);
		display: flex;
		position: relative;
		background-color: var(--color-background);
		/*scroll-margin-top: 170px;*/
		border-bottom-width: var(--bw);

		&:not(:last-child) {
		}
	}
</style>
