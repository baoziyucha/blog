#!/usr/bin/env node

import { promises as fs } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { minimatch } from "minimatch"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const quartzRoot = path.resolve(__dirname, "..")
const configPath = path.join(quartzRoot, "tools", "publish-config.json")

const rawConfig = await fs.readFile(configPath, "utf8")
const config = JSON.parse(rawConfig)

const vaultRoot = path.resolve(quartzRoot, config.vaultRoot ?? "..")
const outputDir = path.resolve(quartzRoot, config.outputDir ?? "content")
const homepageTemplatePath = path.resolve(
  quartzRoot,
  config.homepageTemplate ?? "tools/homepage-template.md",
)
const includePatterns = config.include ?? ["**/*.md"]
const excludePatterns = config.exclude ?? []
const assetSearchDirs = (config.assetSearchDirs ?? ["attachments"]).map((dir) =>
  path.resolve(vaultRoot, dir),
)
const imageExtensions = new Set(
  (config.imageExtensions ?? [".png", ".jpg", ".jpeg"]).map((ext) => ext.toLowerCase()),
)

function toPosix(relPath) {
  return relPath.split(path.sep).join("/")
}

function matchAny(patterns, relPath) {
  return patterns.some((pattern) => minimatch(relPath, pattern, { dot: true, nocase: true }))
}

async function fileExists(absPath) {
  try {
    const stat = await fs.stat(absPath)
    return stat.isFile()
  } catch {
    return false
  }
}

async function ensureDir(absDir) {
  await fs.mkdir(absDir, { recursive: true })
}

async function walkFiles(absDir) {
  const entries = await fs.readdir(absDir, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const absPath = path.join(absDir, entry.name)
    const relPath = toPosix(path.relative(vaultRoot, absPath))

    if (entry.isDirectory()) {
      if (entry.name === ".git" || entry.name === "node_modules") {
        continue
      }
      if (matchAny(excludePatterns, relPath) || matchAny(excludePatterns, `${relPath}/**`)) {
        continue
      }
      files.push(...(await walkFiles(absPath)))
      continue
    }

    if (entry.isFile()) {
      files.push(absPath)
    }
  }

  return files
}

function encodePathForUrl(relPath) {
  return relPath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/")
}

function mapOutputMarkdownPath(relPath) {
  const normalized = toPosix(relPath)

  if (normalized === "index.md") {
    return normalized
  }

  if (normalized.startsWith("blog/") || normalized.startsWith("notes/")) {
    return normalized
  }

  return toPosix(path.join("notes", normalized))
}

function stripWikiMeta(rawTarget) {
  const noAnchor = rawTarget.split("#")[0]
  return noAnchor.trim()
}

async function cleanOutputDirectory() {
  await ensureDir(outputDir)
  const existing = await fs.readdir(outputDir, { withFileTypes: true })
  await Promise.all(
    existing.map((entry) =>
      fs.rm(path.join(outputDir, entry.name), { recursive: true, force: true }),
    ),
  )
}

function resolveAssetCandidates(noteAbsPath, targetPath) {
  const normalized = targetPath.replace(/\\/g, "/")
  const candidates = []

  // Relative to the note first, then vault root and configured attachment directories.
  candidates.push(path.resolve(path.dirname(noteAbsPath), normalized))
  candidates.push(path.resolve(vaultRoot, normalized))

  const targetBase = path.basename(normalized)
  for (const searchDir of assetSearchDirs) {
    candidates.push(path.resolve(searchDir, targetBase))
  }

  return [...new Set(candidates)]
}

function inferImageWidth(sizeToken) {
  if (!sizeToken) return null
  const cleaned = sizeToken.trim()
  const match = cleaned.match(/^(\d+)(x\d+)?$/i)
  return match ? match[1] : null
}

async function copyAsset(absAssetPath, copiedAssets) {
  const relFromVault = toPosix(path.relative(vaultRoot, absAssetPath))
  if (relFromVault.startsWith("..")) {
    return null
  }

  const absOutAsset = path.join(outputDir, relFromVault)
  if (!copiedAssets.has(relFromVault)) {
    await ensureDir(path.dirname(absOutAsset))
    await fs.copyFile(absAssetPath, absOutAsset)
    copiedAssets.add(relFromVault)
  }

  return `/${encodePathForUrl(relFromVault)}`
}

function buildGeneratedIndex(noteRelPaths) {
  const links = noteRelPaths
    .filter((relPath) => relPath !== "index.md")
    .sort((a, b) => a.localeCompare(b, "zh-Hans-CN"))
    .map((relPath) => {
      const noExt = relPath.replace(/\.md$/i, "")
      const url = `./${encodePathForUrl(noExt)}`
      return `- [${noExt}](${url})`
    })

  return `# Yuxiang Tech Notes

This homepage is generated from your Obsidian vault.

- Default private folders excluded: \`person/\`, \`工作/\`, \`Excalidraw/\`.
- Edit \`tools/publish-config.json\` to customize what is public.

## Notes

${links.join("\n")}
`
}

await cleanOutputDirectory()

const allFiles = await walkFiles(vaultRoot)
const markdownFiles = allFiles
  .map((absPath) => ({ absPath, relPath: toPosix(path.relative(vaultRoot, absPath)) }))
  .filter((file) => file.relPath.toLowerCase().endsWith(".md"))
  .filter((file) => matchAny(includePatterns, file.relPath))
  .filter((file) => !matchAny(excludePatterns, file.relPath))
  .sort((a, b) => a.relPath.localeCompare(b.relPath, "zh-Hans-CN"))

const copiedAssets = new Set()
const missingAssets = []
let convertedImageEmbeds = 0

for (const note of markdownFiles) {
  const rawMarkdown = await fs.readFile(note.absPath, "utf8")
  let rewrittenMarkdown = rawMarkdown

  const embedRegex = /!\[\[([^\]]+)\]\]/g
  const replacements = []

  let match
  while ((match = embedRegex.exec(rawMarkdown)) !== null) {
    const full = match[0]
    const inner = match[1].trim()
    const [rawTarget = "", rawSize = ""] = inner.split("|")
    const targetPath = stripWikiMeta(rawTarget)
    const ext = path.extname(targetPath).toLowerCase()

    if (!targetPath || !imageExtensions.has(ext)) {
      continue
    }

    const candidates = resolveAssetCandidates(note.absPath, targetPath)
    let foundAsset = null
    for (const candidate of candidates) {
      if (await fileExists(candidate)) {
        foundAsset = candidate
        break
      }
    }

    if (!foundAsset) {
      missingAssets.push(`${note.relPath} -> ${targetPath}`)
      continue
    }

    const imageUrl = await copyAsset(foundAsset, copiedAssets)
    if (!imageUrl) {
      missingAssets.push(`${note.relPath} -> ${targetPath} (outside vault)`)
      continue
    }

    const width = inferImageWidth(rawSize)
    const alt = path.basename(targetPath, ext)
    const replacement = width
      ? `<img src="${imageUrl}" alt="${alt}" width="${width}" />`
      : `![${alt}](${imageUrl})`

    replacements.push({ full, replacement })
  }

  for (const item of replacements) {
    rewrittenMarkdown = rewrittenMarkdown.replace(item.full, item.replacement)
    convertedImageEmbeds += 1
  }

  const outputRelPath = mapOutputMarkdownPath(note.relPath)
  const outAbsPath = path.join(outputDir, outputRelPath)
  await ensureDir(path.dirname(outAbsPath))
  await fs.writeFile(outAbsPath, rewrittenMarkdown, "utf8")
}

const indexPath = path.join(outputDir, "index.md")
if (await fileExists(homepageTemplatePath)) {
  const homepageTemplate = await fs.readFile(homepageTemplatePath, "utf8")
  await fs.writeFile(indexPath, homepageTemplate, "utf8")
} else if (!(await fileExists(indexPath))) {
  const generated = buildGeneratedIndex(markdownFiles.map((note) => note.relPath))
  await fs.writeFile(indexPath, generated, "utf8")
}

console.log(`Vault root: ${vaultRoot}`)
console.log(`Output dir: ${outputDir}`)
console.log(`Published notes: ${markdownFiles.length}`)
console.log(`Copied assets: ${copiedAssets.size}`)
console.log(`Converted image embeds: ${convertedImageEmbeds}`)

if (missingAssets.length > 0) {
  console.log("\nMissing assets:")
  for (const missing of missingAssets) {
    console.log(`- ${missing}`)
  }
}
