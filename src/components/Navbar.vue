<template>
  <header
    ref="navbar"
    class="z-40 w-full h-14 hstack justify-between bg-c font-ui px-4 md:px-5"
    :class="[
      isFixed && 'fixed -top-14 left-0 transition duration-300 border-b border-c',
      isVisible && 'translate-y-full shadow-nav',
      !isFixed && !isVisible && 'absolute top-0 left-0'
    ]"
  >
    <a class="font-bold text-c-light hover:text-c-dark" href="/">
      <span class="text-lg">hi@zsg</span>
      <div class="icon-[fa6-solid--angle-right] prompt inline-block" />
      <span class="blink">_</span>
    </a>

    <nav class="hstack gap-1.5 sm:gap-4">
      <a class="nav-item" href="/" title="Home">
        <div class="icon-[carbon--home] md:hidden" />
        <span class="max-md:hidden" :class="[activePage === 'home' && 'active']">
          Home
        </span>
      </a>

      <a class="nav-item" href="/projects" title="Projects">
        <div class="icon-[ph--rocket-launch-duotone] md:hidden" />
        <span class="max-md:hidden" :class="[activePage === 'projects' && 'active']">
          Projects
        </span>
      </a>

      <a class="nav-item" href="/blog" title="Blog">
        <div class="icon-[majesticons--pencil-line] md:hidden" />
        <span class="max-md:hidden" :class="[activePage === 'posts' && 'active']">
          Blog
        </span>
      </a>

      <a class="nav-item" href="/about" title="About">
        <div class="icon-[carbon--user] md:hidden" />
        <span class="max-md:hidden" :class="[activePage === 'about' && 'active']">
          About
        </span>
      </a>

      <a
        class="nav-item"
        href="/rss.xml"
        title="RSS"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div class="icon-[jam--rss-feed]" />
      </a>

      <Search />

      <button class="nav-item" title="Toggle dark" @click="toggleDark()">
        <div class="icon-[carbon--sun] dark:icon-[carbon--moon]" />
      </button>

      <slot />
    </nav>
  </header>
</template>

<script setup lang="ts">
import { toggleDark } from "@composables/dark";
import Search from "./Search.vue";

defineProps<{
  activePage?: string;
}>();

const navbar = ref<HTMLElement | null>(null);
const isFixed = ref(false);
const isVisible = ref(false);

onMounted(() => {
  const { y, directions } = useScroll(document);

  watch(y, () => {
    if (directions.top) {
      // scrolling up
      if (y.value > 0 && isFixed.value) isVisible.value = true;
      else {
        isVisible.value = false;
        isFixed.value = false;
      }
    } else if (directions.bottom) {
      // scrolling down
      isVisible.value = false;
      if (navbar.value && y.value > navbar.value!.offsetHeight) isFixed.value = true;
    }
  });
});
</script>

<style scoped>
.prompt {
  vertical-align: -0.2em;
  font-size: 0.85em;
}

.blink {
  animation: blinker 1s none infinite;
}

@keyframes blinker {
  50% {
    opacity: 0;
  }
}

nav span.active {
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-underline-offset: 4px;
}
</style>
