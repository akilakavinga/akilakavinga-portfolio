<script>
	import { otherTechnologies, svelte } from './consts';
	import TechnologyItem from './technology-item.svelte';
</script>

{#snippet svelteShowcase()}
	<TechnologyItem tech={svelte} class="group relative overflow-clip col-span-2 svelte-tech">
		<img class="absolute right-15 opacity-10" src="logos/svelte.png" width="120" alt="" />
	</TechnologyItem>
{/snippet}

<ul class="grid grid-cols-4 gap-4">
	{@render svelteShowcase()}
	{#each otherTechnologies as tech (tech.name)}
		<TechnologyItem {tech} />
	{/each}
</ul>

<style>
	:global(.svelte-tech) {
		--lightness: 97;

		background-color: hsl(from var(--theme) h s var(--lightness));
	}

	:global(.dark .svelte-tech) {
		--lightness: 5;
	}
</style>
