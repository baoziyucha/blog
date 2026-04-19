import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { QuartzComponentProps } from "./quartz/components/types"

const isHomePage = ({ fileData }: QuartzComponentProps) => fileData.slug === "index"
const isSectionLandingPage = ({ fileData }: QuartzComponentProps) =>
  fileData.slug === "notes" || fileData.slug === "blog"
const showSectionChrome = (props: QuartzComponentProps) => !isSectionLandingPage(props)
const isArticlePage = ({ fileData }: QuartzComponentProps) => fileData.slug !== "index"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [
    Component.ConditionalRender({
      component: Component.HomeStreams({
        limit: 4,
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
      component: Component.Breadcrumbs({ rootName: "首页" }),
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
        gap: "0.5rem",
      }),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.Explorer({
        title: "导航",
        folderDefaultState: "collapsed",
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
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs({ rootName: "首页" }),
      condition: showSectionChrome,
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: showSectionChrome,
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: showSectionChrome,
    }),
  ],
  left: [
    Component.ConditionalRender({
      component: Component.PageTitle(),
      condition: showSectionChrome,
    }),
    Component.ConditionalRender({
      component: Component.MobileOnly(Component.Spacer()),
      condition: showSectionChrome,
    }),
    Component.ConditionalRender({
      component: Component.Flex({
        components: [
          {
            Component: Component.Search(),
            grow: true,
          },
          { Component: Component.Darkmode() },
        ],
        gap: "0.5rem",
      }),
      condition: showSectionChrome,
    }),
    Component.ConditionalRender({
      component: Component.Explorer({
        title: "导航",
        folderDefaultState: "collapsed",
      }),
      condition: showSectionChrome,
    }),
  ],
  right: [],
}
