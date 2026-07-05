<script lang="ts">
	import { Technologies } from '$sections/technologies';
	import Section from '$sections/global/section.svelte';
	import { Curtain } from '$sections/global';
	import { Hero } from '$sections/hero';
	import copy from '$lib/data.json';
	import { onMount, tick } from 'svelte';
	import { Projects } from '$sections/projects';
	import { ContactSection } from '$sections/contact';
	import { LucideCopyright } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { Loader } from '$sections/loader';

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
	<Loader />
{/if}
<main class="h-full">
	<div class="w-full h-screen flex flex-col">
		<Section class="max-md:hidden!">
		</Section>

		<Section class="flex-1 border-amber-400 px-0">
			{#snippet child()}
				{#if isMounted}
					<Hero />
				{/if}
			{/snippet}
		</Section>

		<Section class="border-b max-md:hidden!">
		</Section>
	</div>

	{#if isMounted}
		<!-- anchor -->
		<Section id="current-technologies">
			<article class="section-article">
				<header class="space-y-2">
					<h1>{copy.technologies.heading}</h1>
					<p class="text-dynamic-md text-muted-foreground max-w-3xl">
						{copy.technologies.support}
					</p>
				</header>
				<Technologies />
			</article>
		</Section>

		<Section id="projects">
			<article class="section-article">
				<header class="space-y-2">
					<h1>Projects</h1>
					<p class="text-dynamic-md text-muted-foreground max-w-3xl">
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

		<Section class="border-b-0!">
			<article class="py-4 max-sm:py-1 flex gap-1 items-center justify-between max-xs:flex-col max-xs:items-start">
				<a href={resolve('/#')} class="text-4xl max-sm:text-2xl text-muted-foreground hover:text-foreground transition-colors font-sans lowercase font-semibold">
				ak
				</a>
				<p class="text-dynamic-xs flex text-muted-foreground font-mono font-light items-center gap-3">
					<LucideCopyright class="size-[1.25em] inline-block" />
					2026 Akila Kavinga, All rights reserved
				</p>
			</article>
		</Section>
	{/if}
</main>

<style>
  .section-article {
    padding: calc(var(--spacing) * 10) 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3rem;

    @media (width < 960px) {
      padding: calc(var(--spacing) * 4) 0;
      gap: 1rem;
    }

    h1 {
      --size: clamp(1.5rem, 8vw, 3rem);
      font-size: var(--size);
      line-height: var(--size);
      white-space: nowrap;
    }
  }
</style>
