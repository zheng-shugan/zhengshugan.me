<template>
  <button v-if="isToc" class="nav-item" :title="t('nav.toggleToc')" @click="toggleToc">
    <div v-if="isTocOpen" class="icon-[ri--menu-3-line]" />
    <div v-else class="icon-[ri--menu-fold-line]" />
  </button>
</template>

<script setup lang="ts">
import { useTranslations } from "@i18n/utils";

const props = defineProps<{
  lang?: string;
}>();

const t = useTranslations(props.lang);
const { width } = useWindowSize();
const isTocOpen = ref(width.value > 1200);
const isToc = ref(false);

onMounted(() => {
  const toc = document.querySelector("h2#toc");
  isToc.value = toc ? true : false;
  handleClass();
});

const toggleToc = () => {
  isTocOpen.value = !isTocOpen.value;
  handleClass();
};

const handleClass = () => {
  const html = document.querySelector("html") as HTMLElement;
  if (isTocOpen.value) html.classList.add("toc-open");
  else html.classList.remove("toc-open");
};
</script>
