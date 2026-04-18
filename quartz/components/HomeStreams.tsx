import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, resolveRelative } from "../util/path"
import { QuartzPluginData } from "../plugins/vfile"
import { Date, getDate } from "./Date"
import { byDateAndAlphabetical } from "./PageList"
import { classNames } from "../util/lang"

type StreamPrefix = "blog/" | "notes/"

interface Options {
  limit: number
}

const defaultOptions: Options = {
  limit: 4,
}

function isStreamCandidate(page: QuartzPluginData, prefix: StreamPrefix) {
  const filePath = page.filePath ?? ""
  const slug = page.slug ?? ""
  const sectionSlug = prefix.slice(0, -1)

  if (
    !slug.startsWith(prefix) &&
    !filePath.startsWith(prefix) &&
    !filePath.includes(`/${prefix}`) &&
    !filePath.includes(`/${sectionSlug}/`)
  ) {
    return false
  }

  if (
    slug === "index" ||
    slug === "notes" ||
    slug === "blog" ||
    slug === `${sectionSlug}/index` ||
    filePath === `${sectionSlug}/index.md`
  ) {
    return false
  }

  return (
    !filePath.endsWith("resume-template.md") &&
    !filePath.includes("Codex") &&
    !filePath.includes("唤醒") &&
    !filePath.includes("学习计划") &&
    !filePath.endsWith("/README.md")
  )
}

function summarize(page: QuartzPluginData) {
  const frontmatterDescription = page.frontmatter?.description?.replace(/\s+/g, " ").trim() ?? ""
  const raw = (frontmatterDescription || page.description || "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/www\.\S+/g, "")
    .replace(/\s+/g, " ")
    .trim()

  if (!raw) {
    return null
  }

  if (raw.length <= 88) {
    return raw
  }

  return `${raw.slice(0, 88).trimEnd()}…`
}

function sectionLabel(page: QuartzPluginData, prefix: StreamPrefix) {
  const slug = page.slug ?? ""
  const parts = slug.split("/").filter(Boolean)

  if (prefix === "blog/") {
    return "博客"
  }

  const section = parts[1]
  return section && section !== "index" ? section : "笔记"
}

function formatStamp(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}.${month}.${day}`
}

function renderDateMeta(props: QuartzComponentProps, page: QuartzPluginData) {
  return page.dates ? <Date date={getDate(props.cfg, page)!} locale={props.cfg.locale} /> : null
}

function renderFeature(page: QuartzPluginData, prefix: StreamPrefix, props: QuartzComponentProps) {
  const href = resolveRelative(props.fileData.slug!, page.slug!)
  const summary = summarize(page)
  const section = sectionLabel(page, prefix)

  return (
    <article class="home-feature">
      <p class="home-feature__kicker">{prefix === "blog/" ? "最近更新" : "最新公开内容"}</p>
      <div class="home-feature__meta">
        <span>{renderDateMeta(props, page)}</span>
        <span>{section}</span>
      </div>
      <h2>
        <a href={href}>{page.frontmatter?.title ?? "未命名"}</a>
      </h2>
      {summary && <p class="home-feature__summary">{summary}</p>}
      <div class="home-feature__actions">
        <a href={href}>{prefix === "blog/" ? "读这一篇" : "打开笔记"}</a>
        <a
          href={resolveRelative(
            props.fileData.slug!,
            (prefix === "blog/" ? "blog" : "notes") as FullSlug,
          )}
        >
          {prefix === "blog/" ? "更多文章" : "更多笔记"}
        </a>
      </div>
    </article>
  )
}

function renderNoteList(
  pages: QuartzPluginData[],
  props: QuartzComponentProps,
  limit: number,
  sorter: ReturnType<typeof byDateAndAlphabetical>,
) {
  const items = pages.slice().sort(sorter).slice(0, limit)

  return (
    <section class="home-stream home-stream--notes">
      <div class="home-stream__header">
        <div>
          <p class="home-stream__kicker">笔记整理</p>
          <h2>最近整理的</h2>
        </div>
        <a
          class="home-stream__more"
          href={resolveRelative(props.fileData.slug!, "notes" as FullSlug)}
        >
          查看全部
        </a>
      </div>
      <p class="home-stream__description">最近补过和改过的几篇笔记。</p>
      <ul class="home-stream__list">
        {items.map((page, index) => {
          const title = page.frontmatter?.title ?? "未命名"
          const summary = summarize(page)
          return (
            <li class={`home-stream__item ${index === 0 ? "home-stream__item--lead" : ""}`}>
              <p class="home-stream__meta">
                <span>{renderDateMeta(props, page)}</span>
                <span>{sectionLabel(page, "notes/")}</span>
              </p>
              <h3>
                <a href={resolveRelative(props.fileData.slug!, page.slug!)}>{title}</a>
              </h3>
              {summary && <p class="home-stream__summary">{summary}</p>}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default ((userOpts?: Partial<Options>) => {
  const HomeStreams: QuartzComponent = ({
    allFiles,
    cfg,
    displayClass,
    fileData,
    ...props
  }: QuartzComponentProps) => {
    const opts = { ...defaultOptions, ...userOpts }
    const sorter = byDateAndAlphabetical(cfg)
    const sectionProps = { allFiles, cfg, displayClass, fileData, ...props } as QuartzComponentProps
    const blogPages = allFiles
      .filter((page) => isStreamCandidate(page, "blog/"))
      .slice()
      .sort(sorter)
    const notePages = allFiles
      .filter((page) => isStreamCandidate(page, "notes/"))
      .slice()
      .sort(sorter)
    const featuredPage = blogPages[0] ?? notePages[0]
    const featuredPrefix: StreamPrefix = blogPages[0] ? "blog/" : "notes/"
    const latestPublic = [...blogPages, ...notePages].sort(sorter)[0]
    const latestPublicDate = latestPublic?.dates ? getDate(cfg, latestPublic) : null
    const totalPublic = blogPages.length + notePages.length

    return (
      <div class={classNames(displayClass, "home-streams")}>
        <section class="home-overview">
          <div class="home-overview__item">
            <p class="home-overview__label">公开内容</p>
            <p class="home-overview__value">{totalPublic}</p>
            <p class="home-overview__text">笔记和文章都在继续整理。</p>
          </div>
          <div class="home-overview__item">
            <p class="home-overview__label">最近更新</p>
            <p class="home-overview__value">
              {latestPublicDate ? formatStamp(latestPublicDate) : "--"}
            </p>
            <p class="home-overview__text">{latestPublic?.frontmatter?.title ?? "还没有内容"}</p>
          </div>
          <div class="home-overview__item">
            <p class="home-overview__label">主要主题</p>
            <p class="home-overview__value home-overview__value--topics">Java、Spring、数据库</p>
            <p class="home-overview__text">也写消息队列、工程实践和工作里的判断。</p>
          </div>
        </section>
        <div class="home-streams__grid">
          {featuredPage && renderFeature(featuredPage, featuredPrefix, sectionProps)}
          {renderNoteList(notePages, sectionProps, opts.limit, sorter)}
        </div>
        <section class="home-guide">
          <a class="home-guide__lane" href={resolveRelative(fileData.slug!, "notes" as FullSlug)}>
            <span class="home-guide__lane-label">按主题</span>
            <strong>去笔记区</strong>
            <p>适合查概念、原理和成体系的整理。</p>
          </a>
          <a class="home-guide__lane" href={resolveRelative(fileData.slug!, "blog" as FullSlug)}>
            <span class="home-guide__lane-label">按时间</span>
            <strong>去博客区</strong>
            <p>先看最近一篇，再顺着时间往前翻。</p>
          </a>
          <a class="home-guide__lane" href={resolveRelative(fileData.slug!, "tags" as FullSlug)}>
            <span class="home-guide__lane-label">按标签</span>
            <strong>直接找主题</strong>
            <p>已经知道关键词时，这条最快。</p>
          </a>
        </section>
      </div>
    )
  }

  HomeStreams.css = `
    .home-streams {
      display: grid;
      gap: 3rem;
      margin-top: 2.5rem;
    }

    .home-overview {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.8rem;
      border-top: 1px solid color-mix(in srgb, var(--secondary) 18%, transparent);
      padding-top: 1rem;
    }

    .home-overview__item {
      border-top: 1px solid color-mix(in srgb, var(--secondary) 10%, transparent);
      padding-top: 0.8rem;
    }

    .home-overview__label {
      margin: 0;
      color: var(--secondary);
      font-size: 0.82rem;
      font-weight: 700;
    }

    .home-overview__value {
      margin: 0.3rem 0 0;
      color: var(--dark);
      font-family: var(--titleFont);
      font-size: 2rem;
      font-weight: 700;
      line-height: 1.08;
    }

    .home-overview__value--topics {
      font-size: 1.35rem;
      line-height: 1.25;
    }

    .home-overview__text {
      margin: 0.45rem 0 0;
      color: color-mix(in srgb, var(--dark) 84%, black);
      line-height: 1.65;
    }

    .home-streams__grid {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.9fr);
      gap: 2.6rem;
      align-items: start;
    }

    .home-feature,
    .home-stream {
      border-top: 1px solid color-mix(in srgb, var(--secondary) 18%, transparent);
      padding-top: 0.9rem;
    }

    .home-feature__kicker,
    .home-stream__kicker,
    .home-guide__lane-label {
      margin: 0;
      color: var(--secondary);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0;
    }

    .home-feature__meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.7rem 1rem;
      margin-top: 0.95rem;
      color: var(--gray);
      font-size: 0.92rem;
    }

    .home-feature__meta > span {
      display: inline-flex;
      gap: 0.35rem;
      align-items: center;
    }

    .home-feature > h2 {
      margin: 0.4rem 0 0;
      font-size: 2.35rem;
      line-height: 1.06;
    }

    .home-feature > h2 > a {
      color: var(--dark);
      text-decoration: none;
    }

    .home-feature > h2 > a:hover {
      color: var(--secondary);
      text-decoration: underline;
      text-underline-offset: 0.18em;
    }

    .home-feature__summary,
    .home-stream__description,
    .home-guide__lane > p {
      margin: 0.8rem 0 0;
      color: color-mix(in srgb, var(--dark) 88%, black);
      line-height: 1.7;
    }

    .home-feature__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem 1.1rem;
      margin-top: 1.25rem;
    }

    .home-feature__actions > a,
    .home-stream__more,
    .home-guide__lane {
      color: var(--secondary);
      text-decoration: none;
      font-weight: 600;
    }

    .home-feature__actions > a:hover,
    .home-stream__more:hover,
    .home-guide__lane:hover {
      text-decoration: underline;
      text-underline-offset: 0.18em;
    }

    .home-stream__header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      gap: 1rem;
    }

    .home-stream__header h2 {
      margin: 0.28rem 0 0;
      font-size: 1.75rem;
      line-height: 1.12;
    }

    .home-stream__list {
      list-style: none;
      margin: 1rem 0 0;
      padding: 0;
      display: grid;
      gap: 0.95rem;
    }

    .home-stream__item {
      padding-top: 0.85rem;
      border-top: 1px solid color-mix(in srgb, var(--secondary) 10%, transparent);
    }

    .home-stream__item--lead {
      padding-top: 0.2rem;
      border-top: 0;
    }

    .home-stream__meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem 0.9rem;
      margin: 0;
      color: var(--gray);
      font-size: 0.9rem;
    }

    .home-stream__item h3 {
      margin: 0.32rem 0 0;
      font-size: 1.08rem;
      line-height: 1.35;
    }

    .home-stream__item h3 > a {
      color: var(--dark);
      text-decoration: none;
    }

    .home-stream__item h3 > a:hover {
      color: var(--secondary);
      text-decoration: underline;
      text-underline-offset: 0.18em;
    }

    .home-stream__summary {
      margin: 0.36rem 0 0;
      color: color-mix(in srgb, var(--dark) 82%, black);
      line-height: 1.6;
    }

    .home-guide {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.6rem;
      align-items: start;
      border-top: 1px solid color-mix(in srgb, var(--secondary) 18%, transparent);
      padding-top: 1rem;
    }

    .home-guide__lane {
      display: block;
      border-top: 1px solid color-mix(in srgb, var(--secondary) 10%, transparent);
      padding-top: 0.85rem;
      color: var(--dark);
      text-decoration: none;
    }

    .home-guide__lane > strong {
      display: block;
      margin-top: 0.35rem;
      color: var(--dark);
      font-family: var(--titleFont);
      font-size: 1.2rem;
      font-weight: 700;
      line-height: 1.2;
    }

    @media all and (max-width: 900px) {
      .home-overview,
      .home-streams__grid,
      .home-guide {
        grid-template-columns: 1fr;
      }

      .home-overview__value {
        font-size: 1.7rem;
      }

      .home-feature > h2 {
        font-size: 2rem;
      }

      .home-stream__header h2 {
        font-size: 1.55rem;
      }
    }
  `

  return HomeStreams
}) satisfies QuartzComponentConstructor<Partial<Options>>
