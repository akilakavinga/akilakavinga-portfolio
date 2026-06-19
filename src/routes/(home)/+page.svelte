<script lang="ts">
	import { Technologies } from '$features/technologies';
	import Curtain from '$lib/components/curtain.svelte';
</script>

<Curtain />
<main class="h-full px-4 border-2 border-border max-w-7xl flex flex-col mx-auto">
	<section class="sticky py-5! top-0 bg-background">
		<h1 class="inline text-6xl font-light tracking-tighter">akila</h1>
		<span class="text-muted-foreground tracking-wide">.dev</span>
	</section>
	<section class="h-[300px]">
	</section>
	<section class="h-full space-y-6">
		<header class="space-y-2">
			<h1 class="text-5xl font-base font-light tracking-tighter">Current Technologies</h1>
			<p class="text-muted-foreground max-w-3xl">
				I'm proficient in a range of modern technologies that empower me to build highly functional
				solutions. These are some of my main technologies.
			</p>
		</header>
		<Technologies />
	</section>
</main>

<style>
	section {
		padding: 2rem 2rem;
		--bw: 2px;
		border-style: solid;
		border-color: var(--color-border);

		&:not(:last-child) {
			border-bottom-width: var(--bw);
		}
	}
</style>
