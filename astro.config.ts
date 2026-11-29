import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import vue from "@astrojs/vue";
import remarkToc from "remark-toc";
import sitemap from "@astrojs/sitemap";
import autoimport from "unplugin-auto-import/astro";
import { copyAttachments, serveAttachments } from "./src/integrations/attachments";
import { ignoreSearchToc } from "./src/plugins/search";
import { devSearch } from "./src/integrations/search";

// https://astro.build/config
export default defineConfig({
  site: "https://zxh.io/",
  i18n: {
    defaultLocale: "zh",
    locales: ["zh", "en"],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true
    }
  },
  redirects: {
    "/blog": "/zh/blog",
    "/about": "/zh/about",
    "/projects": "/zh/projects"
  },
  integrations: [
    vue(),
    autoimport({
      imports: ["vue", "@vueuse/head", "@vueuse/core"],
      dts: "src/auto-imports.d.ts",
      dirs: ["src/composables"],
      vueTemplate: true,
      eslintrc: {
        enabled: true
      }
    }),
    sitemap(),
    copyAttachments(),
    devSearch()
  ],
  vite: {
    plugins: [tailwindcss(), serveAttachments()]
  },
  markdown: {
    remarkPlugins: [[remarkToc, { maxDepth: 3 }], ignoreSearchToc],
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true
    }
  }
});
