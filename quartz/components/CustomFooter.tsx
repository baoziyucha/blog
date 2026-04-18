import { joinSegments, pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const CustomFooter: QuartzComponent = ({ cfg, fileData, displayClass }: QuartzComponentProps) => {
  const baseDir = pathToRoot(fileData.slug!)

  return (
    <footer class={`${displayClass ?? ""} custom-footer`}>
      <div class="custom-footer__copy">
        <p class="custom-footer__title">{cfg.pageTitle}</p>
        <p class="custom-footer__description">技术笔记和阶段文章，都放在这里。</p>
      </div>
      <ul class="custom-footer__links">
        <li>
          <a href={baseDir}>首页</a>
        </li>
        <li>
          <a href={joinSegments(baseDir, "tags")}>标签</a>
        </li>
        <li>
          <a href="https://github.com/baoziyucha">GitHub</a>
        </li>
        <li>
          <a href="https://github.com/baoziyucha/blog">源码</a>
        </li>
      </ul>
    </footer>
  )
}

export default (() => CustomFooter) satisfies QuartzComponentConstructor
