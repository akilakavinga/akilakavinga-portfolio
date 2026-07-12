<script lang="ts">
	import {
		CopyCheckIcon,
		EyeIcon,
		LoaderCircleIcon,
		Mail,
		MailCheck,
		MapPin,
		UserIcon,
		type LucideIcon
	} from '@lucide/svelte';
	import FreelanceSection from './freelance-section.svelte';
	import ContactForm from './contact-form.svelte';
	import { GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from '$features/social-icons';
	import { iconSocials } from '$lib/consts';
	import * as Tooltip from '$lib/components/ui/tooltip';
	import { Button } from '$lib/components/ui/button';
	import { getEmail } from '../../routes/(home)/index.remote';

	let timeout: ReturnType<typeof setTimeout>;
	let fetching = $state(false);
	let copied = $state(false);
	let email: { username: string; domain: string } | null = $state(null);

	const copy = async () => {
		if (!email) return;
		await navigator.clipboard.writeText(`${email.username}@${email.domain}.com`);
		copied = true;
		timeout = setTimeout(() => (copied = false), 2000);
	};

	$effect(() => {
		return () => {
			if (timeout) {
				clearTimeout(timeout);
			}
		};
	});
</script>

<div class="space-y-5">
	<div class="flex items-center gap-2 max-sm:flex-col max-sm:items-start">
		<ul class="flex items-center gap-3">
			<li
				class={['flex items-center justify-center gap-2 group transition-opacity', copied && 'opacity-50']}
			>
				<div>
					{#if copied}
						<MailCheck class="size-[1em] stroke-[0.1rem] text-muted-foreground" />
					{:else}
						<Mail
							class={[
								'size-[1em] stroke-[0.1rem] text-muted-foreground',
								Boolean(email) && 'group-hover:text-foreground'
							]}
						/>
					{/if}
				</div>
				{#if Boolean(email)}
					<Tooltip.Root disableCloseOnTriggerClick={true} open={copied}>
						<Tooltip.Trigger class="flex items-center">
							<button
								onclick={copy}
								disabled={copied}
								class={[
									'text-muted-foreground! text-dynamic-xs h-fit font-mono tracking-wide disabled:cursor-not-allowed',
									!copied && 'group-hover:text-foreground!'
								]}
							>
								<span>{email?.username}</span><span>@</span><span>{email?.domain}</span><span
									>.com</span
								>
							</button>
						</Tooltip.Trigger>
						<Tooltip.Content side="bottom">
							{copied ? 'Copied!' : 'Copy Email'}
						</Tooltip.Content>
					</Tooltip.Root>
				{:else}
					<Button
						class="text-dynamic-xs w-[13em] h-[2em] bg-accent text-zinc-600! dark:text-zinc-400! font-mono font-normal uppercase tracking-wider"
						variant="ghost"
						onclick={async () => {
							fetching = true;
							email = await getEmail();
							fetching = false;
						}}
					>
						{#if fetching}
							<LoaderCircleIcon class="animate-spin " />
						{:else}
							Show Email
						{/if}
					</Button>
				{/if}
			</li>
			<li class="flex gap-2 items-center group">
				<MapPin class="size-[1em] stroke-[0.1rem] text-muted-foreground" />
				<span class="font-mono tracking-tight text-muted-foreground uppercase text-dynamic-xs"
					>remote | <span class="whitespace-nowrap">sri lanka</span></span
				>
			</li>
		</ul>
		<span class="max-sm:hidden mx-3 font-mono text-muted-foreground">//</span>
		<ul class="flex items-center justify-end gap-3">
			{#each iconSocials as data, i (i)}
				{const Icon = data.icon}
				<li class="">
					<Tooltip.Root>
						<Tooltip.Trigger>
 							<a href={data.url} target="_blank" class="text-dynamic-lg">
								<Icon
									class="size-[1.2em] fill-muted-foreground hover:fill-hero transition-colors duration-75"
								/>
							</a>
						</Tooltip.Trigger>
						<Tooltip.Content side="bottom" >{data.tooltip}</Tooltip.Content>
					</Tooltip.Root>
				</li>
			{/each}
		</ul>
	</div>
	<div class="grid-section">
		<FreelanceSection />
		<div class="separator hidden relative w-full">
			<div class="w-full h-0.5 bg-border"></div>
			<span
				class="bg-background py-1 px-3 absolute right-1/2 translate-x-1/2 bottom-1/2 translate-y-1/2 text-dynamic-xl text-muted-foreground"
				>or</span
			>
		</div>
		<ContactForm />
	</div>
</div>

<style>
	.grid-section {
		display: grid;
		grid-template-columns: 450px 1fr;
		gap: calc(var(--spacing) * 10);

		@media (width < 1100px) {
  		display: flex;
  		flex-direction: column-reverse;
			gap: calc(var(--spacing) * 6);

			& > .separator {
				display: block;
			}
		}
	}
</style>
