<script>
	import ProjectItem from "./project-item.svelte";

</script>
<ul>
  <ProjectItem />
  <ProjectItem />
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
