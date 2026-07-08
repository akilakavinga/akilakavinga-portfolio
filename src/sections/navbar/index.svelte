<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import ThemeToggle from './theme-toggle.svelte';
	import { revealEffect } from '$features/attachments';
	import { resolve } from '$app/paths';
	import MobileNav from './mobile-nav.svelte';

	type Link = { route: string; href: `/#${string}` };
	const links: Link[] = [
		{ route: 'Technologies', href: '/#current-technologies' },
		{ route: 'Projects', href: '/#projects' },
		{ route: 'Contact', href: '/#contact' }
	];

	let scrollY = $state(0)
	let lastScrollY = $state(0);
	let isHidden = $state(false);
	let suppressEffect = $state(false);

	const isScrolled = $derived(scrollY > 50);

	const handleScroll = () => {

  	const topOffset = window.innerHeight - 100;

	  if (suppressEffect) {
			return
		}

		if (scrollY < topOffset) {
      isHidden = false
		} else {
		  isHidden = scrollY > lastScrollY
		}

		lastScrollY = scrollY
	}

	const handleAnchorClick = async (e: MouseEvent) => {
		const anchor = (e.target as Element).closest('a');
		if (anchor?.hash && anchor.origin === location.origin) {
			isHidden = true;
			suppressEffect = true;

			window.addEventListener(
				'scrollend',
				() => {
    		  suppressEffect = false
				},
				{ once: true }
			);
		}
	};

	let {
		class: className,
		ref = $bindable(),
		...restProps
	}: HTMLAttributes<HTMLElement> & { ref?: HTMLElement } = $props();
</script>

<svelte:window bind:scrollY onscroll={handleScroll} onclick={handleAnchorClick} />

<!-- Wrapped the fixed container to animate its transform -->
<header class="fixed mt-8 grid place-items-center px-10 max-md:px-4 w-full top-0" class:hidden-nav={isHidden}>
	<nav bind:this={ref} class={className} class:scrolled={isScrolled} {...restProps}>
		<div class="flex-1">
			<a href={resolve("/#")} class={["text-[clamp(1.5rem,7vw,2.75rem)] tracking-tight font-semibold", !isScrolled && "text-white"]}>ak</a>
		</div>
		<MobileNav class="md:hidden" {isScrolled} />
		<ul class="max-md:hidden flex gap-6 items-center">
			{#each links as { route, href } (route)}
				<li>
					<a style:--shadow-color={!isScrolled ? "white" : ""} {@attach revealEffect} class={["text-muted-foreground", !isScrolled && 'text-muted-hero']} href={resolve(href)}>
						{route}
					</a>
				</li>
			{/each}
			<li>
			<ThemeToggle {isScrolled}/>
			</li>
		</ul>
	</nav>
</header>

<style>
	header {
		z-index: 1002;
		transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
		will-change: transform;
	}

	/* Flies up out of view when active */
	header.hidden-nav {
		transform: translateY(-200%);
	}

	nav {
		width: min(100%, 1440px);
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.5rem 3rem;


		@media (width < 960px) {
      padding: 1% 5%;
		}

		transition:
			background-color 100ms ease-in,
			width 250ms ease-in-out 250ms;
	}

	nav:global(.scrolled) {
		background-color: var(--color-background);
		width: min(96%, 1396.8px);
		border: 1px solid var(--color-border);
	}
</style>
