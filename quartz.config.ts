import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Yuxiang 技术博客",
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
          light: "#f6f0e6",
          lightgray: "#deceb6",
          gray: "#b39f84",
          darkgray: "#4f4b45",
          dark: "#1f2426",
          secondary: "#9b4d2f",
          tertiary: "#1f666c",
          highlight: "rgba(155, 77, 47, 0.12)",
          textHighlight: "#efd06c80",
        },
        darkMode: {
          light: "#11171a",
          lightgray: "#273238",
          gray: "#6e7c80",
          darkgray: "#d9d0c2",
          dark: "#f6eddc",
          secondary: "#ff986c",
          tertiary: "#6ec7c0",
          highlight: "rgba(255, 152, 108, 0.14)",
          textHighlight: "#7f682880",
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
