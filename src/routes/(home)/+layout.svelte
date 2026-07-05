<script lang="ts">
	import TooltipProvider from '$lib/components/ui/tooltip/tooltip-provider.svelte';

	let { children } = $props();
</script>

<TooltipProvider>
  {@render children()}
</TooltipProvider>
