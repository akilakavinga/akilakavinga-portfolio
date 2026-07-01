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
    gap: 2rem;
    grid-template-columns: repeat(
      auto-fit,
      minmax(min(500px, 100%), 1fr)
    );
  }
</style>
