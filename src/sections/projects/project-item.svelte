<script lang="ts">
	import { scrambleEffect } from '$features/attachments';
	import * as Card from '$lib/components/ui/card';
	import NoiseOverlay from '$sections/global/noise-overlay.svelte';
	import { ArrowUpRight, LockIcon, Minus, Square, X } from '@lucide/svelte';
	import { projects } from '$lib/data.json';
	import * as Tooltip from '$lib/components/ui/tooltip';
	import { mode } from 'mode-watcher';

	type ProjectItemProps = {
		item: (typeof projects.items)[number];
	};

	let { item }: ProjectItemProps = $props();

	const links = $derived({ website: item.live_url, github: item.github_url });
</script>

{#snippet browserMockup(imgUrl: string)}
	<div
		class="absolute left-[50%] -translate-x-1/2 top-[20%] max-sm:top-[25%] group-hover:top-[10%] transition-[top,scale] duration-200 w-[93%] max-w-[600px] group-hover:scale-[103%] shadow-[0_1rem_1rem_10px_rgba(0,0,0,0.4))]"
	>
		<div class="bg-background w-full flex gap-3 -mb-0.5 px-3 py-2 text-dynamic-lg justify-end">
			<Minus class="size-[0.75em] stroke-[0.1rem] text-foreground" />
			<Square class="size-[0.75em] stroke-[0.1rem] text-foreground" />
			<X class="size-[0.75em] stroke-3 text-accent-hero" />
		</div>
		<img src={imgUrl} class="w-full object-cover" style="image-rendering: smooth;" alt="Project UI Showcase"/>
	</div>
{/snippet}

<li>
	<Card.Root class="bg-sidebar max-md:py-2 gap-0 h-full">
		<Card.Header class="mb-4 max-md:mb-2">
			<Card.Title class="w-fit font-semibold">
				<span {@attach scrambleEffect} class="text-dynamic-lg">
					{item.title}
				</span>
			</Card.Title>
		</Card.Header>
		<Card.Content  class="project-image-bg relative group duration-300  h-[200px] max-[20rem]:h-[15vh] overflow-clip">
			<NoiseOverlay opacity={0.75} blendMode="overlay" />
			<!-- image demo -->
			{@render browserMockup(mode.current === 'dark' ? item.imageUrl.dark : item.imageUrl.light)}
		</Card.Content>
		<Card.Footer class="bg-background border-t-0 space-y-5 flex-1 space-x-5 block items-start">
			<p class="text-dynamic-sm text-muted-foreground">
				{item.description}
			</p>
			<ul class="flex gap-5">
				{#each Object.entries(links) as [label, url] (label)}
					<li
						class="group flex items-center text-dynamic-lg"
						style:cursor={!url ? 'not-allowed' : ''}
					>
						{#if url}
							<Tooltip.Root>
								<Tooltip.Trigger>
									<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
									<a
										target="_blank"
										href={url}
										class="flex items-center gap-1.5 group text-hero dark:text-muted-hero group-hover:text-foreground font-mono uppercase"
										>{label}
										<ArrowUpRight
											class="text-hero dark:text-muted-hero inline-block size-[1.3em] group-hover:text-foreground"
										/>
									</a>
								</Tooltip.Trigger>
								<Tooltip.Content side="bottom">
									Go to {label[0].toUpperCase() + label.slice(1)}
								</Tooltip.Content>
							</Tooltip.Root>
						{:else}
							<span class="text-muted-foreground flex items-center gap-2 font-mono uppercase">
								{label}
								<LockIcon class="inline-block size-[1em]" />
							</span>
						{/if}
					</li>
				{/each}
			</ul>
			<ul class="space-x-3 space-y-3 max-sm:space-y-2 max-sm:space-x-2">
				{#each item.tags as tag (tag)}
					<li
						class="relative inline-block bg-border px-3 py-0.5 uppercase text-muted-foreground text-dynamic-xs font-mono"
					>
						<NoiseOverlay opacity={0.75} blendMode="color-burn" />
						{tag}
					</li>
				{/each}
				<li></li>
			</ul>
		</Card.Footer>
	</Card.Root>
</li>

<style>
	:global(.project-image-bg) {
		background-color: var(--color-hero);
		&:hover {
			background-color: hsl(from var(--color-hero) h s 30%);
		}
	}
</style>
