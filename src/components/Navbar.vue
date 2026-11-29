<template>
  <header
    ref="navbar"
    class="z-40 w-full h-14 grid grid-cols-[1fr_auto_1fr] items-center gap-2 bg-(--c-nav-bg) backdrop-blur-md backdrop-saturate-180 font-ui px-3 sm:px-4 md:px-5"
    :class="[
      isFixed && 'fixed -top-14 left-0 transition duration-300 border-b border-c',
      isVisible && 'translate-y-full shadow-nav',
      !isFixed && !isVisible && 'absolute top-0 left-0'
    ]"
  >
    <a
      class="justify-self-start font-bold text-c-light hover:text-c-dark no-underline hover:no-underline whitespace-nowrap transition-colors"
      :href="homeHref"
    >
      <span class="text-lg">hi@zsg</span>
      <div class="icon-[fa6-solid--angle-right] prompt inline-block" />
      <span class="blink">_</span>
    </a>

    <nav class="justify-self-center hstack gap-2 sm:gap-5" :aria-label="t('nav.primaryAria')">
      <a class="nav-item" :href="homeHref" :title="t('nav.home')">
        <div class="icon-[carbon--home] md:hidden" />
        <span class="max-md:hidden" :class="[activePage === 'home' && 'active']">
          {{ t("nav.home") }}
        </span>
      </a>

      <a class="nav-item" :href="projectsHref" :title="t('nav.projects')">
        <div class="icon-[ph--rocket-launch-duotone] md:hidden" />
        <span class="max-md:hidden" :class="[activePage === 'projects' && 'active']">
          {{ t("nav.projects") }}
        </span>
      </a>

      <a class="nav-item" :href="blogHref" :title="t('nav.blog')">
        <div class="icon-[majesticons--pencil-line] md:hidden" />
        <span class="max-md:hidden" :class="[activePage === 'posts' && 'active']">
          {{ t("nav.blog") }}
        </span>
      </a>

      <a class="nav-item" :href="aboutHref" :title="t('nav.about')">
        <div class="icon-[carbon--user] md:hidden" />
        <span class="max-md:hidden" :class="[activePage === 'about' && 'active']">
          {{ t("nav.about") }}
        </span>
      </a>
    </nav>

    <div class="justify-self-end hstack gap-1.5 sm:gap-3.5">
      <a
        class="nav-item"
        href="/rss.xml"
        :title="t('nav.rss')"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div class="icon-[jam--rss-feed]" />
      </a>

      <Search :lang="locale" />

      <button class="nav-item" :title="t('nav.toggleDark')" @click="toggleDark()">
        <div class="icon-[carbon--sun] dark:icon-[carbon--moon]" />
      </button>

      <slot />
    </div>
  </header>
</template>

<script setup lang="ts">
import { toggleDark } from "@composables/dark";
import { getLocalizedPath, normalizeLocale, useTranslations } from "@i18n/utils";
import type { UiKey } from "@i18n/ui";
import Search from "./Search.vue";

const props = defineProps<{
  activePage?: string;
  lang?: string;
}>();

const locale = computed(() => normalizeLocale(props.lang));
const translator = computed(() => useTranslations(locale.value));
const t = (key: UiKey, params?: Record<string, string | number>) =>
  translator.value(key, params);

const homeHref = computed(() => getLocalizedPath(locale.value, "home"));
const projectsHref = computed(() => getLocalizedPath(locale.value, "projects"));
const blogHref = computed(() => getLocalizedPath(locale.value, "blog"));
const aboutHref = computed(() => getLocalizedPath(locale.value, "about"));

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
  color: var(--c-text-dark);
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-underline-offset: 4px;
}
</style>
