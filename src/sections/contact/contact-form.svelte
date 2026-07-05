<script lang="ts">
 import { Button } from "$lib/components/ui/button/index.js";
 import { Label } from "$lib/components/ui/label/index.js";
 import { Input } from "$lib/components/ui/input/index.js";
 import * as Card from "$lib/components/ui/card/index.js";
	import { Textarea } from "$lib/components/ui/textarea";
	import type { HTMLAttributes } from "svelte/elements";
	import { cn } from "$lib/utils";
	import NoiseOverlay from "$sections/global/noise-overlay.svelte";

	let {class: className, ...restProps}: HTMLAttributes<HTMLDivElement> =
	  $props()

</script>

<Card.Root {...restProps} class={cn("bg-sidebar h-full p-4", className)}>
 <Card.Content class="px-0 h-full">
  <form class="h-full flex flex-col gap-4">
     <div class="grid gap-2 group">
      <Label for="name" class="group-focus-within:text-foreground text-dynamic-sm! font-mono uppercase text-muted-foreground">Name</Label>
      <Input id="name" type="text" placeholder="Your Name" class="py-6 max-sm:py-4 bg-background! text-dynamic-sm" />
     </div>
    <div class="grid gap-2 group">
     <Label for="name" class="group-focus-within:text-foreground text-dynamic-sm! font-mono uppercase text-muted-foreground">Email</Label>
     <Input id="email" type="email" placeholder="your@email.com" class="py-6 max-sm:py-4 bg-background! text-dynamic-sm" />
    </div>
    <div class="flex flex-col gap-2 h-full">
    <Label for="name" class="group-focus-within:text-foreground text-dynamic-sm! font-mono uppercase text-muted-foreground">Message</Label>
      <Textarea placeholder="How can I help?" class="flex-1 bg-background! resize-none text-dynamic-sm min-h-[150px]" />
    </div>
    <Button type="submit" variant="default" class="px-20 text-dynamic-xl! font-mono tracking-widest font-normal hover:bg-hero hover:text-white uppercase w-fit py-6 max-sm:py-4 relative">
      <NoiseOverlay opacity={0.75}/>
      Submit
    </Button>
  </form>
 </Card.Content>
</Card.Root>
