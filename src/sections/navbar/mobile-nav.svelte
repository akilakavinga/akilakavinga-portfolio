<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Sheet from '$lib/components/ui/sheet/index.js';
	import { buttonVariants } from '$lib/components/ui/button/index.js';
	import { Copyright, MenuIcon, X as XIcon } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import Separator from '$lib/components/ui/separator/separator.svelte';
	import { iconSocials } from '$lib/consts';
	import type { HTMLAttributes } from 'svelte/elements';
	import ThemeToggle from './theme-toggle.svelte';

	let open = $state(false);

	type Link = { route: string; href: `/#${string}` };
	const links: Link[] = [
		{ route: 'Home', href: '/#' },
		{ route: 'Technologies', href: '/#current-technologies' },
		{ route: 'Projects', href: '/#projects' },
		{ route: 'Contact', href: '/#contact' }
	];

	let { class: className, isScrolled, ...restProps }: HTMLAttributes<HTMLDivElement> & {isScrolled: boolean} = $props();
</script>

<div class={className} {...restProps}>
	<Sheet.Root {open} onOpenChange={(v) => (open = v)}>
		<Sheet.Trigger class={buttonVariants({variant: "ghost", size: "icon-lg"})}>
		  <MenuIcon class={["text-dynamic-xl size-[1.67em]", !isScrolled && "text-muted-hero hover:text-white"]}/>
		</Sheet.Trigger>
		<Sheet.Content
			showCloseButton={false}
			side="bottom"
			class="h-[calc(100dvh,1rem)] z-[2000] bg-background/90 -top-1 px-6 py-6"
		>
			<Sheet.Header class="flex-row items-center justify-end p-0">
				<!-- <h1 class="text-3xl font-semibold">ak</h1> -->
				<div class="flex items-center gap-2">
				  <ThemeToggle isScrolled={true}/>
					<Sheet.Close>
						{#snippet child({ props })}
							<Button {...props} class="w-[5em] h-[5em] rounded-[50%]">
								<XIcon class="size-[2rem]" />
							</Button>
						{/snippet}
					</Sheet.Close>
				</div>
			</Sheet.Header>
			<ul class="flex flex-col w-full gap-2 h-full">
				{#each links as { route, href } (route)}
					<li class="w-full">
						<a
							onclick={() => (open = false)}
							href={resolve(href)}
							class="block text-[clamp(1rem,12vw,2.75rem)] hover:text-red-500 font-semibold"
							>{route}</a
						>
					</li>
				{/each}
			</ul>
			<Sheet.Footer class="p-0">
				<pre
					class="text-[clamp(0.7rem,4vw,0.875rem)] font-light uppercase text-muted-foreground tracking-tight w-fit text-left">remote<br
					/>sri lanka
    		</pre>
				<div class="flex gap-4 items-center">
					<a
						href="contact"
						onclick={() => open = false}
						class="text-[clamp(0.7rem,4vw,0.875rem)] uppercase text-accent-hero underline underline-offset-3 tracking-tight font-mono"
					>
						email me
					</a>
					<div class="w-0.5 bg-border h-full"></div>
					<ul class="flex items-center justify-end gap-3">
						{#each iconSocials as data, i (i)}
							{const Icon = data.icon}
							<li class="">
								<a href={data.url} target="_blank" class="text-dynamic-lg">
									<Icon
										class="size-[1.25em] fill-muted-foreground hover:fill-hero transition-colors duration-75"
									/>
								</a>
							</li>
						{/each}
					</ul>
				</div>
				<Separator class="my-3" />

				<div class="flex items-center justify-between">
					<pre
						class="uppercase flex items-center gap-1 text-dynamic-xs text-muted-foreground"><Copyright
							class="inline-block stroke-[0.085rem] size-[1.25em]"
						/> 2026. Akila Kavinga</pre>
					<pre
						class="uppercase text-dynamic-xs text-xs text-muted-foreground">Svelte // Sveltekit</pre>
				</div>
			</Sheet.Footer>
		</Sheet.Content>
	</Sheet.Root>
</div>
