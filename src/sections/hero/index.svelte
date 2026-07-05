<script lang="ts">
	import NoiseOverlay from '$sections/global/noise-overlay.svelte';
	import { Navbar } from '$sections/navbar';
	import { hero as HeroData } from '$lib/data.json';
	import Button from '$lib/components/ui/button/button.svelte';
	import { hopEffect } from '$features/attachments';
	import { dev } from '$app/environment';
	import { onMount } from 'svelte';
	import { MessageCircle, MessageCircleMore, Phone } from '@lucide/svelte';

	const HEADING_DELAY_MS = dev ? 0 : 500;
	let navRef: HTMLElement | undefined = $state()

	onMount(async () => {
		if (window.location.hash) {
			navRef?.style.setProperty("--fade-in-delay", "0ms")
		}
	});
</script>

{#snippet matrixText(text: string)}
  <span class="text-muted-hero uppercase font-mono font-semibold eyebrow">
		{text}
	</span>
{/snippet}

<article
	style:--fade-in-delay={`${HEADING_DELAY_MS * 5}ms`}
	class="w-full max-w-[1440px] mx-auto h-full relative px-6 md:px-15 flex-1 flex flex-col items-center justify-center"
>
	<Navbar bind:ref={navRef} class="fade-in" />
	<NoiseOverlay opacity={0.75} blendMode="overlay" />
	<div class="content flex flex-col w-max gap-2">
		<div class="fade-in flex gap-3 items-center w-full justify-between">
			{@render matrixText('akila kavinga')}
			{@render matrixText('frontend developer // est. 2023')}
			{@render matrixText('sri lanka')}
		</div>
		<h1 {@attach hopEffect({delay: HEADING_DELAY_MS / 1000})} class="text-white font-semibold heading">
  		<span>{HeroData.heading[0]}</span>
  		<span>{HeroData.heading[1]}</span>
		</h1>
		<div class="fade-in opacity-0 flex flex-col items-start gap-2 w-full support-container">
  		<p class="fade-in opacity-0 text-muted-hero text-justify text-pretty support">
  			{HeroData.support}
  		</p>
			<Button
				href="#contact"
				variant="outline"
				class="w-full bg-transparent text-muted-hero border-hero"
			>
			<span class="py-0! my-0! cta-text gap-2 flex items-center">
  			Let's talk
     <MessageCircleMore class="size-[0.8rem] inline-block"/>
			</span>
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

		.eyebrow {
  		font-size: clamp(0.25rem, 2.05vw, var(--text-sm));
		}

		.heading {
  		--size: clamp(1.5rem, 10.5vw + 0.2rem, 6rem);

  		font-size: var(--size);
      line-height: var(--size);
      display: inline;
      display: flex;
      flex-direction: column;

      & > span {
        white-space: nowrap;
      }
		}

		.support-container {
      max-width: clamp(15rem ,37vw, var(--container-sm));
		}

		.support {
      font-size: clamp(0.2rem, 2.8vw, 1rem);
		}

		.cta-text {
		  font-size: clamp(0.65rem, 1.5vw, 1rem);
		}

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
