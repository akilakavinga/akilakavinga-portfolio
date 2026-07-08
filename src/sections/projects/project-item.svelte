<script lang="ts">
	import { scrambleEffect } from '$features/attachments';
	import * as Card from '$lib/components/ui/card';
	import NoiseOverlay from '$sections/global/noise-overlay.svelte';
	import { ArrowUpRight, LockIcon } from '@lucide/svelte';
	import { projects } from '$lib/data.json';
	import * as Tooltip from '$lib/components/ui/tooltip';

	type ProjectItemProps = {
		item: (typeof projects.items)[number];
	};

	let { item }: ProjectItemProps = $props();

	const links = $derived({ website: item.live_url, github: item.github_url });
</script>

<li>
	<Card.Root class="bg-sidebar max-md:py-2 gap-0">
		<Card.Header class="mb-4 max-md:mb-2">
			<Card.Title class="w-fit font-semibold">
				<span {@attach scrambleEffect} class="text-dynamic-lg">
					{item.title}
				</span>
			</Card.Title>
		</Card.Header>
		<Card.Content class="relative px-0">
			<NoiseOverlay opacity={0.75} blendMode="overlay" />
			<!-- image demo -->
			<div class="p-0 w-full bg-muted h-[250px]"></div>
		</Card.Content>
		<Card.Footer class="bg-background border-t-0 space-y-3 space-x-5 block items-start">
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
									<a target="_blank" href={url}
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
			<ul class="flex gap-3 mt-3">
				{#each item.tags as tag (tag)}
					<li
						class="relative bg-border px-3 py-0.5 uppercase text-muted-foreground text-dynamic-xs font-mono"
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
