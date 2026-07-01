<script lang='ts'>
	import { Mail, MapPin, UserIcon, type LucideIcon } from "@lucide/svelte";
	import FreelanceSection from "./freelance-section.svelte";
	import ContactForm from "./contact-form.svelte";
	import { Button } from "$lib/components/ui/button";

	type LogoSocial = {icon: LucideIcon, label: string, content: string}

	const logoSocials: LogoSocial[] = [
	  {icon: Mail ,label: "Email Address", content: "akilamain@gmail.com"},
	  {icon: MapPin ,label: "Location", content: "Remote / Sri Lanka"},
	]

</script>
<div class="grid grid-cols-2 gap-y-10 gap-x-10">
  <ul class="col-span-2 flex gap-10 items-center">
    {#each logoSocials as {icon: Icon, label, content}, i (label)}
    <li class="grid grid-cols-[auto_1fr] w-fit gap-x-4 items-center">
      <div class="relative row-span-2 grid place-items-center ring-1 ring-hero  h-full aspect-square">
        <Icon class="size-5 text-hero "/>
      </div>
      <span class="text-[0.6rem] font-mono uppercase text-hero dark:text-muted-hero">{label}</span>
      <span
        class:uppercase={i === 1}
        class="font-mono font-semibold text-sm tracking">{content}</span>
    </li>
    {/each}
  </ul>
  <FreelanceSection />
  <ContactForm />
  <div class="w-full space-y-6 col-span-2">
    <div class="relative w-full bg-border h-0.5 col-span-2">
      <span class="absolute right-1/2 bottom-1/2 translate-x-1/2 translate-y-1/2 bg-background text-muted-foreground font-mono font-light text-sm px-2">or you can find me here</span>
    </div>
    <ul class="flex items-center justify-center gap-6">
    {#each Array.from({length: 4}) as _, i (i)}
        <li>
          <Button variant="outline" class="w-[50px] aspect-square h-full bg-background! border-foreground hover:border-muted-foreground hover:text-muted-foreground dark:border-hero! dark:text-hero  dark:hover:border-muted-hero! dark:hover:text-muted-hero">
            <UserIcon class="size-5"/>
          </Button>
        </li>
    {/each}
    </ul>
  </div>
</div>
