<script lang="ts">
	import { Technologies } from '$sections/technologies';
	import Section from '$sections/global/section.svelte';
	import { Curtain } from '$sections/global';
	import { Hero } from '$sections/hero';
	import copy from '$lib/data.json';
	import { onMount } from 'svelte';
	import { Loader } from '$sections/loader';

	let isMounted = $state(false);
	onMount(() => {
		isMounted = true;
	});
</script>

<Curtain />
{#if !isMounted}
  <Loader />
{/if}
<main class="relative h-full">
	<div class="w-full h-screen flex flex-col">
		<Section></Section>

		<Section class="flex-1 px-0">
			{#snippet child()}
  			{#if isMounted}
  					<Hero />
  			{/if}
			{/snippet}
		</Section>

		<Section></Section>
	</div>

	{#if isMounted}
	<Section id="current-technologies">
		<article class="space-y-5">
			<header class="space-y-2">
				<h1 class="text-5xl font-light">{copy.technologies.heading}</h1>
				<p class="text-muted-foreground max-w-3xl">
					{copy.technologies.support}
				</p>
			</header>
			<Technologies />
		</article>
	</Section>

	<Section id="projects">
		<article class="space-y-5">
			<header class="space-y-2">
				<h1 class="text-5xl font-light">Projects</h1>
				<p class="text-muted-foreground max-w-3xl">
					Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fuga laboriosam facilis fugit
					cum voluptatem cumque illum, fugiat, sunt numquam soluta ad iure incidunt laborum
				</p>
			</header>
			<!-- TODO: Projects Here -->
		</article>
	</Section>

	<Section id="contact-me">
		<article class="space-y-5">
			<header class="space-y-2">
				<h1 class="text-5xl font-light">Contact Me</h1>
				<p class="text-muted-foreground max-w-3xl">
					Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fuga laboriosam facilis fugit
					cum voluptatem cumque illum, fugiat, sunt numquam soluta ad iure incidunt laborum
				</p>
			</header>
			<!-- TODO: Contact Me Here -->
		</article>
	</Section>

	<Section class="h-screen"></Section>
	<Section class="border-b-0"></Section>
	{/if}
</main>
