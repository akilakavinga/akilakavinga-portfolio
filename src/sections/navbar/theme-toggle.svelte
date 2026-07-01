<script lang='ts'>
	import { Button } from '$lib/components/ui/button';
	import { toggleTheme } from '$sections/global/curtain.svelte';
	import { Moon, Sun } from '@lucide/svelte';
	import { mode } from 'mode-watcher';

	let { isScrolled }: { isScrolled: boolean } = $props();
</script>

<li>
	<Button
    onclick={() => toggleTheme()}
		variant="ghost"
		size="icon-sm"
		class={[
			'text-muted-foreground hover:bg-transparent! transition-colors hover:text-foreground flex relative overflow-clip',
			!isScrolled && 'text-muted-hero hover:text-white'
		]}
	>
	  {#if mode.current === "light"}
			<Moon class="size-5"/>
		{:else}
  		<Sun class="size-5"/>
		{/if}
	</Button>
</li>
