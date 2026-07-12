<script lang='ts'>
	// import { otherTechnologies, svelte } from './consts';
	import TechnologyItem from './technology-item.svelte';
	import {technologies as techData} from "$lib/data.json"
	import type { Technology } from '$lib/consts';
</script>

{#snippet svelteShowcase()}
	<TechnologyItem tech={techData.items[0] as Technology} class="group relative overflow-clip svelte-tech">
		<img class="absolute hidden sm:block right-15 opacity-10" src="logos/svelte.png" width="120" alt="" />
	</TechnologyItem>
{/snippet}

<ul>
	<!-- {@render svelteShowcase()} -->
	{#each (techData.items as Technology[]) as tech (tech.name)}
	    {#if tech.name !== "Svelte + SvelteKit"}
			<TechnologyItem {tech} />
			{:else}
			<TechnologyItem {tech} class="group relative overflow-clip svelte-tech">
				<img class="absolute hidden sm:block right-15 opacity-10" src={tech.iconUrl} width="120" alt="" />
			</TechnologyItem>
			{/if}
	{/each}
	<!-- <span class="text-muted-foreground text-sm flex items-center justify ">and more...</span> -->
</ul>

<style>
	:global(.svelte-tech) {
		--lightness: 94;

		background-color: hsl(from var(--theme) h s var(--lightness));

		@media (width > 664px) {
      grid-column: span 2;
		}
	}

	:global(.dark .svelte-tech) {
		--lightness: 5;
	}

	ul {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
		gap: 1rem;

		@media (width < 420px) {
      gap: 0.7rem;
		}
	}
</style>
