<script lang="ts">
	import TooltipProvider from '$lib/components/ui/tooltip/tooltip-provider.svelte';

	let { children } = $props();
</script>

<svelte:head>
  <title>Akila Kaving | Frontend Dev</title>
</svelte:head>

<TooltipProvider delayDuration={200}>
  {@render children()}
</TooltipProvider>
