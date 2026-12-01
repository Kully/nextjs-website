import { readFile } from "node:fs/promises"
import path from "node:path"
import { marked } from "marked"

const CONTENT_DIR = path.join(process.cwd(), "content", "case-studies")

/**
 * Reads a case study's markdown body and renders it to HTML.
 * @param slug Case study slug; must match a file in content/case-studies.
 * @returns Rendered HTML for the case study body.
 */
export async function getCaseStudyHtml(slug: string): Promise<string> {
  const markdown = await readFile(path.join(CONTENT_DIR, `${slug}.md`), "utf8")
  return marked.parse(markdown, { async: false })
}
