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
	<div class="space left"></div>
	{#if child}
		{@render child()}
	{:else}
		<div class="content">
			{@render children?.()}
		</div>
	{/if}
	<div class="space right"></div>
</section>

<style>
	.space {
		width: 40px;
		&.left {
			border-right-width: 1px;
		}
		&.right {
			border-left-width: 1px;
		}
	}
	.content {
  	position: relative;
		height: 100%;
		flex: 1;
		padding: 1rem 2rem;
	}
	section {
		--bw: 2px;
		border-style: solid;
		border-inline-width: var(--bw);
		border-color: var(--color-border);
		display: flex;
		position: relative;
		scroll-margin-top: 115px;

		&:not(:last-child) {
		border-bottom-width: var(--bw);
		}
	}
</style>
