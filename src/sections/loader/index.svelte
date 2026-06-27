<script>
	import { fade } from 'svelte/transition';
</script>

<div
	out:fade={{ duration: 500, delay: 500 }}
	class="fixed z-10 bg-background inset-0 w-full h-full grid place-items-center"
>
  <div class="fade-in w-fit">
    <h1 class="font-sans font-semibold text-7xl">ak.</h1>
      <div class="loading-bar"></div>
    </div>
  </div>

<style>
  @keyframes fadeIn {
    from {
      /*opacity: 0;*/
    }
    to {
      opacity: 1;
    }
  }
  .fade-in {
    animation: fadeIn 2s ease forwards;
  }
  @keyframes loading {
    0%, 100% {
      left: 0;
      right: 101%;
    }
    25% {
      left: 0;
      right: 0;
    }
    75% {
      left: 101%;
      right: 0;
    }
  }
  .loading-bar {
    position: relative;
    height: 5px;
    width: 100%;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      background-color: var(--color-foreground);

      animation: loading 1.5s ease-out infinite
    }


  }
</style>
