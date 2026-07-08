<script lang="ts">
	import { toggleTheme } from '$sections/global/curtain.svelte';
	import { Moon, Sun } from '@lucide/svelte';
	import { mode } from 'mode-watcher';
	import { Switch } from "bits-ui";


	let { isScrolled }: { isScrolled: boolean } = $props();
</script>

<div class="flex items-center space-x-2">
  <Switch.Root
    bind:checked={
      () => mode.current === 'dark',
      () => toggleTheme()
    }
    id="dnd"
    name="hello"
    class={[
      "ring ring-ring dark:ring-0 focus-visible:ring focus-visible:ring-offset-1 focus-visible:ring-muted-hero focus-visible:ring-offset-background bg-border focus-visible:outline-hidden peer inline-flex h-[28px] min-h-[28px] w-[52px] shrink-0 cursor-pointer items-center rounded-full px-[3px] transition-colors duration-250 disabled:cursor-not-allowed disabled:opacity-50",
      !isScrolled && "bg-muted/30! ring-0"
    ]}
  >
    <Switch.Thumb
      class={[
       "relative bg-background ring dark:ring-0 ring-ring dark:bg-foreground pointer-events-none block size-[22px] shrink-0 rounded-full data-[state=checked]:translate-x-5.5 data-[state=unchecked]:translate-x-0",
       !isScrolled && "ring-0"
      ]}
      >
        <!-- <div class={[
          "absolute bottom-1/2 translate-y-1/2 right-1/2 translate-x-1/2 text-foreground dark:text-background",
          !isScrolled && "text-dark-hero!"
        ]}>
          {#if mode.current === "dark"}
          <Moon class="size-3 stroke-[0.15rem]"/>
          {:else}
          <Sun class="size-3 stroke-[0.15rem]"/>
          {/if}
        </div> -->
      </Switch.Thumb>
  </Switch.Root>
</div>
