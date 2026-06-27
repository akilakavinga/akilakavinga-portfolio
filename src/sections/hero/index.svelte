<script lang="ts">
	import NoiseOverlay from '$sections/global/noise-overlay.svelte';
	import { Navbar } from '$sections/navbar';
	import { hero as HeroData } from '$lib/data.json';
	import Button from '$lib/components/ui/button/button.svelte';
	import { matrixEffect } from '$features/attachments/matrix-effect';
	import { hopEffect } from '$features/attachments/hop-effect';

	const HEADING_DELAY_MS = 500;
</script>

{#snippet matrixText(text: string)}
	<span class=" text-muted-hero uppercase font-mono font-light text-sm">
		{text}
	</span>
	<!-- <span {@attach matrixEffect} class="text-muted-hero uppercase font-mono font-light text-sm">
		{text}
	</span> -->
{/snippet}

<article
	style:--fade-in-delay={`${HEADING_DELAY_MS * 5}ms`}
	class="w-full relative px-15 flex-1 flex flex-col items-center justify-center"
>
	<div class="grid grid-cols-5 px-15 w-full absolute bottom-0 right-5"></div>
	<Navbar class="fade-in" />
	<NoiseOverlay opacity={0.75} blendMode="overlay" />
	<div class="content flex flex-col w-fit gap-2">
		<div class="fade-in flex gap-3 items-center justify-between">
			{@render matrixText('akila kavinga')}
			{@render matrixText('frontend developer // est. 2023')}
			{@render matrixText('sri lanka')}
		</div>
		<h1
			{@attach hopEffect({
				delay: HEADING_DELAY_MS / 1000
			})}
			class="max-w-[780px] text-white text-8xl font-semibold -ml-1.5"
		>
			{HeroData.heading}
		</h1>
		<!-- <h1 class="max-w-[780px] text-white text-8xl font-semibold -ml-1.5">
			{HeroData.heading}
		</h1> -->
		<p class="fade-in opacity-0 text-muted-hero text-justify max-w-sm">
			{HeroData.support}
		</p>
		<div class="fade-in opacity-0 flex flex-col gap-2 p-1 max-w-sm w-full">
			<Button
				href="#contact-me"
				variant="outline"
				class="w-full bg-transparent text-muted-hero border-hero"
			>
				Let's talk
			</Button>
		</div>
	</div>
</article>

<style>
	@keyframes fadeIn {
		to {
			opacity: 1;
		}
	}

	article {
		--fade-in-duration: 1s;

		--gr-from: hsl(from var(--color-hero) h s l);
		--gr-accent: hsl(from var(--color-hero) calc(h + 160) s l);
		--gr-to: hsl(from var(--color-dark-hero) h s l);

		position: relative;
		background-color: black;

		z-index: 1;

		&::before {
			z-index: -1;
			opacity: 0;
			content: '';
			position: absolute;
			inset: 0;
			background-image:
				linear-gradient(to bottom, transparent 60%, var(--color-dark-hero) 100%),
				radial-gradient(
					circle at bottom,
					var(--gr-to) 40%,
					var(--gr-accent) 67%,
					var(--gr-from) 69%
				);
			animation: fadeIn var(--fade-in-duration) ease forwards var(--fade-in-delay);
		}

		:global(.fade-in) {
			opacity: 0;
			animation: fadeIn var(--fade-in-duration) ease forwards var(--fade-in-delay);
		}
	}

	:global(.dark) article {
		--lightness: 10%;
	}
</style>
