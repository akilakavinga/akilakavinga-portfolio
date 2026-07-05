<script lang='ts'>
	import { Mail, MapPin, UserIcon, type LucideIcon } from "@lucide/svelte";
	import FreelanceSection from "./freelance-section.svelte";
	import ContactForm from "./contact-form.svelte";
	import XIcon from "./icons/x.svelte";
	import GithubIcon from "./icons/github.svelte";
	import LinkedinIcon from "./icons/linkedin.svelte";
	import InstagramIcon from "./icons/instagram.svelte";

	type LogoSocial = {icon: LucideIcon, label: string, content: string}

	const iconSocials = [
	  {icon: XIcon},
	  {icon: GithubIcon},
	  {icon: LinkedinIcon},
	  {icon: InstagramIcon},
	]

</script>
<div class="space-y-5">
  <div class="flex items-center gap-3 max-sm:flex-col max-sm:items-start">
    <ul class="flex items-center gap-3">
      <li class="flex gap-2 items-center group">
        <Mail class="size-[1.125em] stroke-[0.1rem] text-muted-foreground group-hover:text-foreground" />
        <span
          class="font-mono tracking-tight text-muted-foreground lowercase text-dynamic-lg group-hover:text-foreground">akilakavinga@test.com</span>
      </li>
      <li class="flex gap-2 items-center group">
        <MapPin class="size-[1.125em] stroke-[0.1rem] text-muted-foreground group-hover:text-foreground" />
        <span
          class="font-mono tracking-tight text-muted-foreground lowercase text-dynamic-lg group-hover:text-foreground">remote | sri lanka</span>
      </li>
    </ul>
    <span class="max-sm:hidden mx-3 font-mono text-muted-foreground">//</span>
    <ul class="flex items-center justify-end gap-3">
    {#each iconSocials as data, i (i)}
      {const Icon = data.icon}
        <li class="">
          <a href="##" class="text-dynamic-lg">
            <Icon class="size-[1.25em] fill-muted-foreground hover:fill-hero transition-colors duration-75"/>
          </a>
        </li>
    {/each}
    </ul>
  </div>
  <div class="grid-section">
    <FreelanceSection />
    <div class="separator hidden relative w-full">
      <div class="w-full h-0.5 bg-border"></div>
      <span class="bg-background py-1 px-3 absolute right-1/2 translate-x-1/2 bottom-1/2 translate-y-1/2 text-dynamic-xl text-border">or</span>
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
      grid-template-columns: 1fr;
      gap: calc(var(--spacing) * 6);

      & > .separator {
        display: block;
      }
    }
  }
</style>
