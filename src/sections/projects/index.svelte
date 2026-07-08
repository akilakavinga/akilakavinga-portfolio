<script>
	import ProjectItem from "./project-item.svelte";
	import { projects } from "$lib/data.json"

</script>
<ul>
  {#each projects.items as item (item.title)}
    <ProjectItem {item} />
  {/each}
</ul>

<style>
  ul {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(
      auto-fit,
      minmax(min(300px, 100%), 1fr)
    );
  }
</style>
