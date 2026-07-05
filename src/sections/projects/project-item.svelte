<script lang='ts'>
	import { revealEffect, scrambleEffect } from '$features/attachments';
  import * as Card from '$lib/components/ui/card'
	import NoiseOverlay from '$sections/global/noise-overlay.svelte';
	import AnimatedLink from '$sections/navbar/animated-link.svelte';
	import { ArrowUpRight } from '@lucide/svelte';
</script>


<li>
  <Card.Root class="bg-sidebar max-md:py-2 gap-0">
  <Card.Header class="mb-4 max-md:mb-2">
    <Card.Title class="w-fit font-semibold">
      <span {@attach scrambleEffect} class="text-dynamic-lg">
        n8n-clone // nodebase
      </span>
    </Card.Title>
  </Card.Header>
  <Card.Content class="relative px-0">
    <NoiseOverlay opacity={0.75} blendMode="overlay"/>
    <!-- image demo -->
    <div class="p-0 w-full bg-muted h-[250px]">
    </div>
  </Card.Content>
  <Card.Footer class="bg-background border-t-0 space-y-3 space-x-5 block items-start">
    <p class="text-dynamic-sm text-muted-foreground">
      A custom high-performance clone of n8n, optimzed for local execution and enterprise scalability.
    </p>
    <ul class="flex gap-5">
      {#each ['website', 'github'] as  lnk (lnk)}
        <li class="flex items-center text-dynamic-lg gap-1 ">
          <a {@attach revealEffect} href="##" class="text-hero dark:text-muted-hero font-mono uppercase">{lnk}</a>
          <ArrowUpRight class="text-hero dark:text-muted-hero inline-block size-4.5"/>
        </li>
      {/each}
    </ul>
    <ul class="flex gap-3 mt-3">
      {#each ['svelte', 'inngest', 'ai/sdk'] as tech (tech) }
        <li class="relative bg-border px-3 py-0.5 uppercase text-muted-foreground text-dynamic-xs font-mono">
          <NoiseOverlay opacity={0.75} blendMode="color-burn"/>
          {tech}
        </li>
      {/each}
      <li></li>
    </ul>
  </Card.Footer>
  </Card.Root>
</li>
