<script lang="ts">
	import { Technologies } from '$sections/technologies';
	import Section from '$sections/global/section.svelte';
	import { Curtain } from '$sections/global';
	import { Hero } from '$sections/hero';
</script>

<Curtain />
<main class="relative h-full">
	<div class="w-full h-screen flex flex-col">
		<Section></Section>

		<Section class="flex-1 px-0">
			{#snippet child()}
				<Hero />
			{/snippet}
		</Section>

		<Section></Section>
	</div>

	<Section id="current-technologies">
		<article class="space-y-5">
			<header class="space-y-2">
				<h1 class="text-5xl font-light">Current Technologies</h1>
				<p class="text-muted-foreground max-w-3xl">
					I'm proficient in a range of modern technologies that empower me to build highly
					functional solutions. These are some of my main technologies.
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
</main>
