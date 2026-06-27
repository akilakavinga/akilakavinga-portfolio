<script lang="ts">
	import { resolve } from '$app/paths';
	import { cn } from '$lib/utils';
	import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';

	let tag: HTMLHeadingElement | undefined = $state();
	let { children, class: className, ...restProps }: HTMLAttributes<HTMLHeadingElement> = $props();

	const innerText = $derived(tag ? tag.innerText : '');
</script>

<h1 class="hidden select-none pointer-events-none" bind:this={tag}>{@render children?.()}</h1>

<h1
  class={cn(
    "max-w-[780px] text-white text-8xl font-semibold -ml-1.5",
    !innerText && "text-transparent",
    className
  )}
	{...restProps}
>
  {#if !innerText}
    {@render children?.()}
  {:else}
  {#each innerText.split(" ") as w, i (i) }
    <span class="inline-block mr-[0.85rem]">
      {#each w as c,j (j) }
        <span class="char" style:--t={j} style:--char={`"${c}"`}>{c}</span>
      {/each}
    </span>
    {/each}
  {/if}
</h1>

<style>
  @keyframes hop {
    to {
      transform: translateY(0px);
    }
  }
  .char {
    position: relative;
    color: transparent;
    overflow: clip;
  }

  .char::after {
    content: var(--char);
    color: white;
    position: absolute;
    top: 0.5rem;
    left: 0;
    transform: translateY(3ex);

    animation: hop 1s ease forwards;
    animation-delay: calc(20ms * var(--t))
  }
</style>
