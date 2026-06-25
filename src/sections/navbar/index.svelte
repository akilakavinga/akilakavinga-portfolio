<script lang="ts">
	import { resolve } from '$app/paths';
	import { Logo } from '$sections/global';
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import AnimatedLink from './animated-link.svelte';

	type Link = { route: string; href: `/#${string}` };
	const links: Link[] = [
		{ route: 'Technologies', href: "/#current-technologies" },
		{ route: 'Projects', href: '/#projects' }
	];


	let isMounted = $state(false)
	let scrollY = $state(0);
	const isScrolled = $derived(scrollY > 50)
	onMount(() => {
	  isMounted = true
	})
</script>

<svelte:window bind:scrollY/>

<header class="fixed mt-8 grid place-items-center px-10 w-full top-0">
  {#if isMounted}
  	<nav class:scrolled={isScrolled} in:fade>
     <div class="flex-1">
     		<Logo href="/#" class={[!isScrolled && 'text-white']} />
     </div>
  		<ul class="flex gap-5">
  			{#each links as { route, href } (route)}
  				<li>
            <AnimatedLink class={[
              !isScrolled && 'text-muted-hero hover:text-white'
            ]} {href}>
              <span>{route}</span>
            </AnimatedLink>
  				</li>
  			{/each}
  			<li>Get in touch</li>
  		</ul>
  	</nav>
	{/if}
</header>

<style>
	header {
		z-index: 1000;
	}
	nav {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: between;
		padding: 0.75rem 3rem;
		/*border-radius: 2rem;*/

		transition:
			background-color 100ms ease-in,
			width 250ms ease-in-out 250ms,
			padding 250ms ease-in-out,
			border 100ms ease-in-out;
	}

	nav:global(.scrolled) {
    /*padding-block: 1rem;*/
		background-color: var(--color-background);
		width: 97%;
		border: 1px solid var(--color-border);
	}
</style>
