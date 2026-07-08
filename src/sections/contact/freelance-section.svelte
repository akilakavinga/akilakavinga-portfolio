<script lang="ts">
	import { cn } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import * as Card from '$lib/components/ui/card';
	import copy from '$lib/data.json';
	import Separator from '$lib/components/ui/separator/separator.svelte';
	import { ArrowRight, LockIcon } from '@lucide/svelte';
	import { scrambleEffect } from '$features/attachments';
	import NoiseOverlay from '$sections/global/noise-overlay.svelte';

	let { class: className, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();
	const { title, support, links, expertise } = copy.contact.freelance;
</script>

<Card.Root {...restProps} class={cn('gap-0 bg-sidebar px-4', className)}>
	<Card.Header class="px-0">
		<Card.Title class="font-semibold font-mono uppercase">
      <span {@attach scrambleEffect} class="text-dynamic-xl">{title}</span>
		</Card.Title>
		<Separator class="bg-ring/50 mt-2 mb-4" />
		<Card.Description>
		<span class="text-dynamic-md">
		{support}
		</span>
		</Card.Description>
	</Card.Header>

	<Card.Content class="py-6 px-0">
		<ul class="space-y-4">
			{#each links as link, i (link)}
				{const idStr = (i + 1).toString().padStart(2, '0')}
				<li class="group flex items-center gap-4">
				  {#if Boolean(link.url)}
					<a
						class="relative bg-background group-hover:bg-hero transition-colors group-hover:text-white py-5 max-md:py-3.5 px-4 ring ring-ring/50 group-hover:ring-ring/70 flex items-center justify-between w-full"
						target="_blank"
						href={link.url}
					>
					  <NoiseOverlay opacity={0.75} />
						<span class="text-left ml-5 w-full text-dynamic-xl font-mono font-semibold uppercase">
							{link.label}
						</span>
						<ArrowRight class="size-[1.5em] text-muted-foreground group-hover:text-white" />
					</a>
					<span
						class="font-mono text-dynamic-xl text-muted-foreground group-hover:text-foreground font-light"
					>
						{`[${idStr}]`}
					</span>
					{:else}
					<span
						class="relative bg-border transition-colors text-muted-foreground py-5 max-md:py-3.5 px-4 flex items-center justify-between w-full"
					>
					  <NoiseOverlay opacity={0.75} />
						<span class="text-left ml-5 w-full text-dynamic-xl font-mono font-semibold uppercase">
							{link.label}
						</span>
						<LockIcon class="size-[1.25em] text-muted-foreground" />
					</span>
					<span
						class="font-mono text-dynamic-xl text-muted-foreground font-light"
					>
						{`[${idStr}]`}
					</span>
					{/if}
				</li>
			{/each}
		</ul>
	</Card.Content>
	<Separator class="bg-ring/50 my-2" />
	<Card.Footer class="px-0 border-0 flex-col gap-4 items-start bg-transparent">
  	<h2 class="font-mono text-dynamic-md uppercase tracking-wide text-hero dark:text-muted-hero">
     Expertise Available:
   </h2>
		<ul class="space-y-2 space-x-2">
			{#each expertise as skill (skill)}
				<li
					class="min-w-fit inline-block uppercase font-mono px-3 py-0.5 text-dynamic-xs ring ring-ring/30"
				>
					{skill}
				</li>
			{/each}
		</ul>
	</Card.Footer>
</Card.Root>
