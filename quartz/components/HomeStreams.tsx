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
  limit: 3,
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

  if (raw.length <= 104) {
    return raw
  }

  return `${raw.slice(0, 104).trimEnd()}…`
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

function renderDateMeta(props: QuartzComponentProps, page: QuartzPluginData) {
  return page.dates ? <Date date={getDate(props.cfg, page)!} locale={props.cfg.locale} /> : null
}

function renderFeature(page: QuartzPluginData, prefix: StreamPrefix, props: QuartzComponentProps) {
  const href = resolveRelative(props.fileData.slug!, page.slug!)
  const summary = summarize(page)
  const listHref = resolveRelative(
    props.fileData.slug!,
    (prefix === "blog/" ? "blog" : "notes") as FullSlug,
  )

  return (
    <section class="home-section home-section--feature">
      <div class="home-section__header">
        <p class="home-section__kicker">{prefix === "blog/" ? "最新文章" : "最新公开内容"}</p>
        <a class="home-section__more" href={listHref}>
          {prefix === "blog/" ? "博客归档" : "全部笔记"}
        </a>
      </div>
      <article class="home-feature">
        <p class="home-feature__meta">
          <span>{renderDateMeta(props, page)}</span>
          <span>{sectionLabel(page, prefix)}</span>
        </p>
        <h2>
          <a href={href}>{page.frontmatter?.title ?? "未命名"}</a>
        </h2>
        {summary && <p class="home-feature__summary">{summary}</p>}
        <div class="home-feature__actions">
          <a href={href}>{prefix === "blog/" ? "读这一篇" : "打开笔记"}</a>
          <a href={listHref}>{prefix === "blog/" ? "更多文章" : "更多笔记"}</a>
        </div>
      </article>
    </section>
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
    <section class="home-section home-section--notes">
      <div class="home-section__header">
        <p class="home-section__kicker">最近整理的笔记</p>
        <a
          class="home-section__more"
          href={resolveRelative(props.fileData.slug!, "notes" as FullSlug)}
        >
          查看全部
        </a>
      </div>
      {items.length > 0 ? (
        <ul class="home-note-list">
          {items.map((page) => {
            const href = resolveRelative(props.fileData.slug!, page.slug!)

            return (
              <li class="home-note-list__item">
                <p class="home-note-list__date">{renderDateMeta(props, page)}</p>
                <h3>
                  <a href={href}>{page.frontmatter?.title ?? "未命名"}</a>
                </h3>
              </li>
            )
          })}
        </ul>
      ) : (
        <p class="home-note-list__empty">还没有公开笔记。</p>
      )}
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

    return (
      <div class={classNames(displayClass, "home-streams")}>
        {featuredPage && renderFeature(featuredPage, featuredPrefix, sectionProps)}
        {renderNoteList(notePages, sectionProps, opts.limit, sorter)}
      </div>
    )
  }

  HomeStreams.css = `
    .home-streams {
      display: grid;
      gap: 2.6rem;
      max-width: 48rem;
      margin: 1.8rem auto 0;
    }

    .home-section {
      border-top: 1px solid color-mix(in srgb, var(--secondary) 16%, transparent);
      padding-top: 1rem;
    }

    .home-section__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .home-section__kicker {
      margin: 0;
      color: var(--secondary);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0;
    }

    .home-section__more {
      color: var(--secondary);
      font-size: 0.92rem;
      font-weight: 600;
      text-decoration: none;
    }

    .home-section__more:hover,
    .home-feature__actions > a:hover,
    .home-note-list__item h3 > a:hover {
      text-decoration: underline;
      text-underline-offset: 0.18em;
    }

    .home-feature {
      margin-top: 0.9rem;
    }

    .home-feature__meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.7rem 1rem;
      margin: 0;
      color: var(--gray);
      font-size: 0.92rem;
    }

    .home-feature__meta > span {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }

    .home-feature > h2 {
      margin: 0.5rem 0 0;
      max-width: 14ch;
      font-size: 2.8rem;
      line-height: 1.02;
      text-wrap: balance;
    }

    .home-feature > h2 > a,
    .home-note-list__item h3 > a {
      color: var(--dark);
      text-decoration: none;
    }

    .home-feature > h2 > a:hover {
      color: var(--secondary);
    }

    .home-feature__summary {
      margin: 0.95rem 0 0;
      max-width: 38rem;
      color: color-mix(in srgb, var(--dark) 88%, black);
      line-height: 1.75;
    }

    .home-feature__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.8rem 1.2rem;
      margin-top: 1.25rem;
    }

    .home-feature__actions > a {
      color: var(--secondary);
      font-weight: 600;
      text-decoration: none;
    }

    .home-note-list {
      list-style: none;
      margin: 0.85rem 0 0;
      padding: 0;
    }

    .home-note-list__item {
      display: grid;
      grid-template-columns: 8.75rem minmax(0, 1fr);
      gap: 0.9rem 1.25rem;
      align-items: baseline;
      padding: 0.95rem 0;
      border-top: 1px solid color-mix(in srgb, var(--secondary) 10%, transparent);
    }

    .home-note-list__item:first-child {
      border-top: 0;
    }

    .home-note-list__date,
    .home-note-list__empty {
      margin: 0;
      color: var(--gray);
      font-size: 0.92rem;
    }

    .home-note-list__item h3 {
      margin: 0;
      font-size: 1.15rem;
      line-height: 1.35;
    }

    .home-note-list__empty {
      margin-top: 1rem;
    }

    @media all and (max-width: 900px) {
      .home-streams {
        max-width: 100%;
      }

      .home-feature > h2 {
        font-size: 2.25rem;
      }

      .home-note-list__item {
        grid-template-columns: 1fr;
        gap: 0.35rem;
      }
    }
  `

  return HomeStreams
}) satisfies QuartzComponentConstructor<Partial<Options>>
