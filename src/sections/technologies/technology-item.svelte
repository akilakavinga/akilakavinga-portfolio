<script lang="ts">
	import type { Technology } from '$lib/consts';
	import { cn } from '$lib/utils';
	import NoiseOverlay from '$sections/global/noise-overlay.svelte';
	import type { Snippet } from 'svelte';

	interface TechnologyProps {
		tech: Technology;
		logo?: Snippet<[]>;
		description?: Snippet<[]>;
		name?: Snippet<[]>;
		children?: Snippet<[]>;
		class?: string;
	}

	let { tech, class: className, logo, name, description, children }: TechnologyProps = $props();
</script>

<li
	style:--theme={tech.theme}
	class={cn('relative dark:bg-sidebar bg-accent group py-2.5 px-3 gap-5 grid grid-cols-[auto_1fr] items-center', className)}
>
	{const betterAuthCss = tech.name === 'Better-auth' ? 'dark:invert' : ''}
	<img src={tech.iconUrl} alt={tech.name} class={['object-contain shrink-0', betterAuthCss]} />
	<div>
		<h3 class="text-dynamic-xl whitespace-nowrap tracking-tight font-sans font-semibold">{tech.name}</h3>
		<p class="text-dynamic-xs whitespace-nowrap text-muted-foreground font-light">{tech.description}</p>
	</div>
	{@render children?.()}
	<NoiseOverlay opacity={0.75} blendMode="overlay"/>
</li>

<style>
	li {
		transition: background-color 200ms ease-in-out;

		& > img {
		  --min: calc(var(--spacing) * 4.5);
		  --max: calc(var(--spacing) * 10);
      width: clamp(var(--min), 6vw, var(--max));
		}

		& > div > h3 {
  		/*font-size: clamp(0.75rem, 2vw, 1rem);*/
		}

		& > div > p {
  		/*font-size: clamp(0.2rem, 2.2vw, 0.875rem);*/
		}

		& > div > h3, p {
  		transition: color 200ms ease-in-out;
		}
	}
	li:hover {
		background-color: hsl(from var(--theme) h s 92);
		& h3 {
		  color: color-mix(in oklab, var(--theme), var(--color-foreground) 75%);
		}
		& p {
		  color: color-mix(in oklab, var(--theme), var(--color-muted-foreground) 75%)
		}
	}

	/* Dark Mode */
	:global(.dark) {

		li:hover {
			background-color: hsl(from var(--theme) h s 10);
		}
	}
</style>
