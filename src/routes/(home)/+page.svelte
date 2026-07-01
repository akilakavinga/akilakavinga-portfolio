<script lang="ts">
	import { Technologies } from '$sections/technologies';
	import Section from '$sections/global/section.svelte';
	import { Curtain } from '$sections/global';
	import { Hero } from '$sections/hero';
	import copy from '$lib/data.json';
	import { onMount, tick } from 'svelte';
	import { Loader } from '$sections/loader';
	import { Projects } from '$sections/projects';
	import { ContactSection } from '$sections/contact';
	import { LucideCopyright } from '@lucide/svelte';

	let isMounted = $state(false);
	onMount(async () => {
		isMounted = true;
		await tick();
		if (window.location.hash) {
			const id = window.location.hash.replace('#', '');
			const element = document.getElementById(id);
			if (element) element.scrollIntoView();
		}
	});
</script>

<Curtain />
{#if !isMounted}
	<!-- <Loader /> -->
{/if}
<main class=" h-full">
	<div class="w-full h-screen flex flex-col">
		<Section></Section>

		<Section class="flex-1 border-amber-400 px-0">
			{#snippet child()}
				{#if isMounted}
					<Hero />
				{/if}
			{/snippet}
		</Section>

		<Section class="border-b"></Section>
	</div>

	{#if isMounted}
		<!-- anchor -->
		<Section id="current-technologies">
			<article class="space-y-5 py-10 h-full flex flex-col justify-center">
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
			<article class="space-y-5 py-10 flex flex-col justify-center">
				<header class="space-y-2">
					<h1 class="text-5xl font-light">Projects</h1>
					<p class="text-muted-foreground max-w-3xl">
						Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fuga laboriosam facilis fugit
						cum voluptatem cumque illum, fugiat, sunt numquam soluta ad iure incidunt laborum
					</p>
				</header>
				<Projects />
			</article>
		</Section>

		<Section id="contact">
			<article class="space-y-5 py-10 flex flex-col justify-center">
				<header class="space-y-2">
					<h1 class="text-5xl font-light">{copy.contact.heading}</h1>
				</header>
				<ContactSection />
			</article>
		</Section>

		<Section>
			<article class="py-4 flex items-center justify-between">
				<h1 class="text-4xl font-sans lowercase font-semibold">
				ak
				</h1>
				<p class="text-sm flex text-muted-foreground font-mono font-light items-center gap-3">
					<LucideCopyright class="size-4 inline-block" />
					2026 Akila Kavinga, All rights reserved
				</p>
			</article>
		</Section>
	{/if}
</main>
