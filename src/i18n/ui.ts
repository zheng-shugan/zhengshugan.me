export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

export const ui = {
  zh: {
    // Navbar
    "nav.primaryAria": "主导航",
    "nav.home": "首页",
    "nav.projects": "项目",
    "nav.blog": "博客",
    "nav.about": "关于",
    "nav.rss": "RSS 订阅",
    "nav.toggleDark": "切换深色模式",
    "nav.toggleToc": "切换目录",

    // Blog & Post
    "blog.title": "博客",
    "blog.allTags": "全部",
    "blog.readMore": "阅读全文",
    "blog.readMoreAria": "阅读全文：{title}",
    "blog.tagsAria": "文章标签",
    "post.readingTime": "{minutes} 分钟阅读",
    "post.editOnGithub": "在 GitHub 上编辑此页",
    "post.editTitle": "编辑链接",

    // Projects & About
    "projects.title": "项目",
    "about.title": "关于",

    // Search dialog
    "search.triggerTitle": "搜索文章（⌘/Ctrl+K）",
    "search.triggerAria": "搜索文章",
    "search.title": "搜索文章",
    "search.subtitle": "在中英文博客中查找标题、标签和正文",
    "search.closeAria": "关闭搜索",
    "search.keywordLabel": "关键词",
    "search.placeholder": "搜索文章…",
    "search.statusFailed": "搜索加载失败，请检查网络后重试。",
    "search.statusLoading": "正在搜索…",
    "search.statusIdle": "输入关键词，查找你想读的文章。",
    "search.statusEmpty": "没有找到相关文章，试试其他关键词。",
    "search.statusResults": "找到 {total} 篇文章，已显示 {shown} 篇。",
    "search.devError": "开发搜索索引生成失败，请查看终端日志，修复后重试。",
    "search.retry": "重试",
    "search.loadingMore": "加载中…",
    "search.loadMore": "加载更多",
    "search.footerHint": "按 Esc 关闭 · Tab 切换结果 · Enter 打开文章",
    "search.langZh": "中文",
    "search.langEn": "English"
  },
  en: {
    // Navbar
    "nav.primaryAria": "Primary navigation",
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.blog": "Blog",
    "nav.about": "About",
    "nav.rss": "RSS",
    "nav.toggleDark": "Toggle dark mode",
    "nav.toggleToc": "Toggle table of contents",

    // Blog & Post
    "blog.title": "Blog",
    "blog.allTags": "all",
    "blog.readMore": "Read more",
    "blog.readMoreAria": "Read more: {title}",
    "blog.tagsAria": "Post tags",
    "post.readingTime": "{minutes} min",
    "post.editOnGithub": "Edit this page on GitHub",
    "post.editTitle": "Edit link",

    // Projects & About
    "projects.title": "Projects",
    "about.title": "About",

    // Search dialog
    "search.triggerTitle": "Search posts (⌘/Ctrl+K)",
    "search.triggerAria": "Search posts",
    "search.title": "Search posts",
    "search.subtitle": "Search titles, tags, and content across Chinese and English posts",
    "search.closeAria": "Close search",
    "search.keywordLabel": "Keywords",
    "search.placeholder": "Search posts…",
    "search.statusFailed":
      "Failed to load search. Check your connection and try again.",
    "search.statusLoading": "Searching…",
    "search.statusIdle": "Type keywords to find posts you want to read.",
    "search.statusEmpty": "No matching posts found. Try another keyword.",
    "search.statusResults": "Found {total} posts, showing {shown}.",
    "search.devError":
      "Dev search index failed to build. Check terminal logs and retry.",
    "search.retry": "Retry",
    "search.loadingMore": "Loading…",
    "search.loadMore": "Load more",
    "search.footerHint": "Esc to close · Tab to navigate · Enter to open",
    "search.langZh": "中文",
    "search.langEn": "English"
  }
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLocale];
