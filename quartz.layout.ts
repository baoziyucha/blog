import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { QuartzComponentProps } from "./quartz/components/types"

const isHomePage = ({ fileData }: QuartzComponentProps) => fileData.slug === "index"
const isArticlePage = ({ fileData }: QuartzComponentProps) => fileData.slug !== "index"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [
    Component.ConditionalRender({
      component: Component.RecentNotes({
        title: "最近更新",
        limit: 6,
        showTags: false,
        filter: (page) => {
          const filePath = page.filePath ?? ""
          return (
            page.slug !== "index" &&
            !filePath.endsWith("resume-template.md") &&
            !filePath.includes("Codex") &&
            !filePath.includes("唤醒") &&
            !filePath.includes("学习计划") &&
            !filePath.endsWith("/README.md")
          )
        },
      }),
      condition: isHomePage,
    }),
  ],
  footer: Component.CustomFooter(),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.TagList(),
      condition: isArticlePage,
    }),
  ],
  left: [
    Component.ConditionalRender({
      component: Component.PageTitle(),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.MobileOnly(Component.Spacer()),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.Flex({
        components: [
          {
            Component: Component.Search(),
            grow: true,
          },
          { Component: Component.Darkmode() },
          { Component: Component.ReaderMode() },
        ],
      }),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.Explorer({
        title: "专题导航",
        folderDefaultState: "open",
      }),
      condition: isArticlePage,
    }),
  ],
  right: [
    Component.ConditionalRender({
      component: Component.DesktopOnly(Component.TableOfContents()),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.Backlinks(),
      condition: isArticlePage,
    }),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer({
      title: "专题导航",
      folderDefaultState: "open",
    }),
  ],
  right: [],
}
