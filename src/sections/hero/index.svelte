<script lang="ts">
	import { matrixEffect } from '$features/attachments/matrix-effect';
	import NoiseOverlay from '$sections/global/noise-overlay.svelte';
	import { Navbar } from '$sections/navbar';

	let angle = $state(0);
	$effect(() => {
		const sec = 100;
		const duration = (sec * 1000) / (360 - 1);
		let interval: ReturnType<typeof setInterval>;

		interval = setInterval(() => {
			angle = (angle % 360) + 1;
		}, duration);

		return () => {
			clearInterval(interval);
		};
	});
</script>

{#snippet matrixText(text: string)}
	<span {@attach matrixEffect} class="text-muted-hero uppercase font-mono font-light text-sm">
		{text}
	</span>
{/snippet}

<article
	style:--angle="{angle}deg"
	class="relative px-15 flex-1 flex flex-col items-center justify-center"
>
	<div class=" grid grid-cols-5 px-15 w-full absolute bottom-0 right-5"></div>
	<Navbar />
	<NoiseOverlay opacity={0.75} blendMode="overlay" />
	<div class="flex flex-col gap-2">
		<div class="flex gap-3 items-center justify-between">
			{@render matrixText('akila kavinga')}
			{@render matrixText('frontend developer // est. 2023')}
			{@render matrixText('sri lanka')}
		</div>
		<h1 class="heading text-white text-8xl font-semibold -ml-1.5">
			Web experiences,<br />
			Built with precision
		</h1>
		<p class="text-muted-hero text-justify max-w-3xl">
			Building web interfaces with SvelteKit, clean component architecture, and a sharp eye for
			detail from structure to pixel-perfect execution.
		</p>
	</div>
</article>

<style>
	article {
		--lightness: 5%;
		--from: var(--color-hero);
		--to: hsl(from var(--from) h s var(--lightness));

		background-image: linear-gradient(var(--angle), var(--from), var(--to) 100%);

		.heading {
			color: transparent;
			background-image: linear-gradient(calc(var(--angle) * -1), white, var(--color-muted-hero));
			background-clip: text;
		}
	}

	/*:global(.dark) article {
		--lightness: 20%;
	}*/
</style>
