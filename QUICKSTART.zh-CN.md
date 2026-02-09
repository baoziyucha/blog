# Quartz 免费博客快速上线

这个目录已经按你的 Obsidian 仓库做了初始化，默认策略是:

- 自动发布 Markdown 笔记到 `content/`
- 自动把 `![[图片.png]]` 转成标准 Markdown 图片
- 默认不发布 `person/`、`工作/`、`Excalidraw/`

## 1. 本地预览

```bash
cd blog-quartz
export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"
nvm use 22
npm install
npm run dev:obsidian
```

本地地址: `http://localhost:8080`

## 2. 每次发布前同步内容

```bash
cd blog-quartz
npm run build:obsidian
```

如果你只想更新内容不构建:

```bash
npm run prepare:obsidian
```

## 3. 修改公开范围

编辑 `tools/publish-config.json`:

- `include`: 允许发布的路径模式
- `exclude`: 禁止发布的路径模式
- `assetSearchDirs`: 图片查找目录

## 4. 部署到 GitHub Pages (免费)

1. 在 GitHub 创建一个空仓库(不要初始化 README)
2. 在 `blog-quartz` 下执行:

```bash
git remote set-url origin <你的仓库URL>
git remote add upstream https://github.com/jackyzha0/quartz.git
npx quartz sync --no-pull
```

3. GitHub 仓库设置:
   - `Settings -> Pages -> Source` 选 `GitHub Actions`
4. 推送到 `v4` 分支后会自动触发:
   - `.github/workflows/deploy-github-pages.yml`

## 5. 上线前要改的两处

1. `quartz.config.ts` 里的 `baseUrl`
   - 例如: `yourname.github.io/repo` 或自定义域名
2. `quartz.config.ts` 里的 `pageTitle`
   - 改成你的博客名
