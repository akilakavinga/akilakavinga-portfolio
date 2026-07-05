<script lang='ts'>
	import { resolve } from "$app/paths";
	import { cn } from "$lib/utils";
	import type { HTMLAttributes } from "svelte/elements";

  let {
    class: className,
    href,
    ...restProps
  }: HTMLAttributes<HTMLAnchorElement> & {href?: string} = $props();
</script>

<a href={resolve((href ?? "##") as `/#${string}`)} {...restProps} class={cn(
  "inline tracking-tighter text-5xl font-light",
  className
)}>
  ak
</a>
