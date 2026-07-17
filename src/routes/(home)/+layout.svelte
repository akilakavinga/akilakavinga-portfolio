<script lang="ts">
	import SEOHeader from '$lib/components/SEOHeader.svelte';
  import TooltipProvider from '$lib/components/ui/tooltip/tooltip-provider.svelte';

	let { children } = $props();

</script>

<SEOHeader />

<TooltipProvider delayDuration={200}>
  {@render children()}
</TooltipProvider>
