<script lang='ts'>
	import { resolve } from "$app/paths";
	import type { HTMLAttributes } from "svelte/elements";

  let {
    class: className,
    href,
    ...restProps
  }: HTMLAttributes<HTMLAnchorElement> & {href?: string} = $props();
</script>

<a href={resolve(href as `/#${string}`)} {...restProps} class={className}>
  <h1 class="inline text-5xl font-light">akila</h1>
  <span class="text-muted-foreground text-sm tracking-wide">.dev</span>
</a>
