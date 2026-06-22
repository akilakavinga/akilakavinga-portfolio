<script lang="ts">
	import { Technologies } from '$sections/technologies';
	import Section from '$sections/global/section.svelte';
	import { Curtain, Logo } from '$sections/global';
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
					I'm proficient in a range of modern technologies that empower me to build highly
					functional solutions. These are some of my main technologies.
				</p>
			</header>
			<!-- TODO: Projects Here -->
		</article>
	</Section>

	<Section class="h-screen"></Section>
	<Section class="border-b-0"></Section>
</main>
