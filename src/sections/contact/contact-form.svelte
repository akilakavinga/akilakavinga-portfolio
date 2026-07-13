<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Textarea } from '$lib/components/ui/textarea';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';
	import NoiseOverlay from '$sections/global/noise-overlay.svelte';
	import { contactForm as contactFormRemote } from '../../routes/(home)/index.remote';
	import { contactFormSchema } from '$lib/schema';
	import * as Field from '$lib/components/ui/field';
	import { CircleCheckBig, RotateCw } from '@lucide/svelte';

	type EnhanceFunc = Parameters<typeof contactFormRemote.enhance>[0];

	let { class: className, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();
	let messageSent = $state(false);

	const enhanceFunc: EnhanceFunc = async ({ submit, form }) => {
		let timeout: ReturnType<typeof setTimeout>;
		try {
			await submit();

			form.reset();
			messageSent = true;
			timeout = setTimeout(() => (messageSent = false), 3000);
		} catch (err) {
			console.error(err);
		}

		return () => {
			clearTimeout(timeout);
		};
	};
</script>

<Card.Root {...restProps} class={cn('bg-sidebar h-full p-4', className)}>
	<Card.Content class="px-0 h-full">
		<form
			{...contactFormRemote.preflight(contactFormSchema).enhance(enhanceFunc)}
			class="h-full flex flex-col gap-4"
		>
			<Field.Field class="grid gap-2 group">
				<Field.Label
					for="name"
					class="group-focus-within:text-foreground text-dynamic-sm! font-mono uppercase text-muted-foreground"
					>Name</Field.Label
				>
				<Input
					{...contactFormRemote.fields.name.as('text')}
					disabled={Boolean(contactFormRemote.pending)}
					aria-invalid="false"
					id="name"
					placeholder="Your Name"
					class="py-6 max-sm:py-4 bg-background! text-dynamic-sm"
				/>
				<Field.Error errors={contactFormRemote.fields.name.issues()} />
			</Field.Field>
			<Field.Field class="grid gap-2 group">
				<Field.Label
					for="email"
					class="group-focus-within:text-foreground text-dynamic-sm! font-mono uppercase text-muted-foreground"
					>Email</Field.Label
				>
				<Input
					{...contactFormRemote.fields.email.as('email')}
					aria-invalid="false"
					disabled={Boolean(contactFormRemote.pending)}
					id="email"
					placeholder="your@email.com"
					class="py-6 max-sm:py-4 bg-background! text-dynamic-sm"
				/>
				<Field.Error errors={contactFormRemote.fields.email.issues()} />
			</Field.Field>
			<Field.Field class="relative flex flex-col gap-2 h-full">
				<Field.Label
					for="message"
					class="group-focus-within:text-foreground text-dynamic-sm! font-mono uppercase text-muted-foreground"
					>Message</Field.Label
				>
				<Textarea
					{...contactFormRemote.fields.content.as('text')}
					aria-invalid="false"
					disabled={Boolean(contactFormRemote.pending)}
					id="message"
					placeholder="How can I help?"
					class="relative flex-1 bg-background! resize-none text-dynamic-sm min-h-[150px]"
				/>
				<Field.Error errors={contactFormRemote.fields.content.issues()} />
				<span
					class="absolute bottom-1.5 right-3 opacity-60 text-end -mt-2 text-muted-foreground font-mono text-dynamic-xs"
					>{contactFormRemote.fields.content.value()?.length || 0}</span
				>
			</Field.Field>
			<Button
				disabled={Boolean(contactFormRemote.pending)}
				type="submit"
				variant="default"
				class={[
					'w-[300px] max-xs:w-[min(60vw,200px)] text-dynamic-xl! font-mono tracking-widest font-normal hover:bg-hero disabled:bg-hero disabled:text-white hover:text-white uppercase py-6 max-sm:py-5 relative',
					messageSent && 'bg-lime-600 text-white'
				]}
			>
				<NoiseOverlay opacity={0.75} />
				{#if Boolean(contactFormRemote.pending)}
					<span class="flex items-center gap-3">
						<RotateCw class="animate-spin size-[1.15em]" />
						Submitting...
					</span>
				{:else if messageSent}
					<span class="flex items-center gap-3">
						<CircleCheckBig class="size-[1.15em] mb-0.5" />
						<span>Message Sent</span>
					</span>
				{:else}
					Submit
				{/if}
			</Button>
		</form>
	</Card.Content>
</Card.Root>
