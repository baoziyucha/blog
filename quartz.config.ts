import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Yuxiang 的笔记与博客",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "zh-CN",
    baseUrl: "baoziyucha.github.io/blog",
    ignorePatterns: ["private", "templates", ".obsidian", "person", "工作", "Excalidraw"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "local",
      cdnCaching: true,
      typography: {
        title: "Iowan Old Style",
        header: "Baskerville",
        body: "PingFang SC",
        code: "SF Mono",
      },
      colors: {
        lightMode: {
          light: "#f3f7f4",
          lightgray: "#d6e1da",
          gray: "#708078",
          darkgray: "#32423d",
          dark: "#101916",
          secondary: "#b45632",
          tertiary: "#1f7a68",
          highlight: "rgba(31, 122, 104, 0.12)",
          textHighlight: "#f0ca6b80",
        },
        darkMode: {
          light: "#0f1715",
          lightgray: "#1c2926",
          gray: "#7d8f88",
          darkgray: "#d8e3de",
          dark: "#f3f7f4",
          secondary: "#ef8d5e",
          tertiary: "#58c2ae",
          highlight: "rgba(88, 194, 174, 0.14)",
          textHighlight: "#8c6f2680",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config
