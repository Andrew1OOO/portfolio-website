import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProjectFrontmatter = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  timeframe: string;
  location?: string;
  thumbnail?: string;
  tags: string[];
  highlights: string[];
  tech: string[];
  links: ProjectLink[];
  published?: boolean;
};

export type ProjectSection = {
  heading: string;
  html: string;
};

export type ProjectContent = ProjectFrontmatter & {
  sections: ProjectSection[];
};

const projectsDir = path.join(process.cwd(), "content/projects");

async function markdownToHtml(markdown: string) {
  if (!markdown.trim()) {
    return "";
  }

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(markdown);

  return String(file);
}

function assertFrontmatter(frontmatter: Record<string, unknown>): asserts frontmatter is ProjectFrontmatter {
  const required = ["slug", "title", "summary", "role", "timeframe", "tags", "highlights", "tech", "links"];

  for (const key of required) {
    if (frontmatter[key] === undefined) {
      throw new Error(`Missing required frontmatter field: ${key}`);
    }
  }
}

export async function getProjectSlugs(): Promise<string[]> {
  const entries = await fs.readdir(projectsDir);
  return entries
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

function parseTimeframeToDate(timeframe: string): Date {
  // Handle formats like "August 2025 to Present", "February 2022", "2024", etc.
  // Extract the first date mentioned
  const cleaned = timeframe.trim();
  
  // Try to match "Month Year" format (e.g., "February 2022", "August 2025")
  const monthYearMatch = cleaned.match(/(\w+)\s+(\d{4})/);
  if (monthYearMatch) {
    const monthName = monthYearMatch[1];
    const year = parseInt(monthYearMatch[2], 10);
    const monthIndex = new Date(`${monthName} 1, ${year}`).getMonth();
    if (monthIndex >= 0) {
      return new Date(year, monthIndex, 1);
    }
  }
  
  // Try to match just year format (e.g., "2024")
  const yearMatch = cleaned.match(/^(\d{4})/);
  if (yearMatch) {
    const year = parseInt(yearMatch[1], 10);
    return new Date(year, 0, 1); // Use January 1st as default
  }
  
  // Fallback to current date if parsing fails
  return new Date();
}

export async function getAllProjectMetadata(): Promise<ProjectFrontmatter[]> {
  const slugs = await getProjectSlugs();

  const projects = await Promise.all(
    slugs.map(async (slug) => {
      const filePath = path.join(projectsDir, `${slug}.md`);
      const file = await fs.readFile(filePath, "utf8");
      const { data } = matter(file);

      assertFrontmatter(data);

      return data;
    }),
  );

  // Filter out unpublished projects (published defaults to true if not specified)
  const publishedProjects = projects.filter((project) => project.published !== false);

  return publishedProjects.sort((a, b) => {
    const dateA = parseTimeframeToDate(a.timeframe);
    const dateB = parseTimeframeToDate(b.timeframe);
    // Sort in descending order (newest first)
    return dateB.getTime() - dateA.getTime();
  });
}

export async function getProjectBySlug(slug: string): Promise<ProjectContent> {
  const filePath = path.join(projectsDir, `${slug}.md`);
  const file = await fs.readFile(filePath, "utf8");
  const { data, content } = matter(file);

  assertFrontmatter(data);

  const rawSections = content
    .split(/\n(?=##\s+)/)
    .filter((section) => section.trim().startsWith("## "));

  const sections: ProjectSection[] = [];

  for (const section of rawSections) {
    const headingMatch = section.match(/^##\s+(.+)$/m);
    const heading = headingMatch ? headingMatch[1].trim() : "";
    const body = section.replace(/^##\s+(.+)\n?/, "");
    const html = await markdownToHtml(body.trim());

    sections.push({ heading, html });
  }

  return {
    ...(data satisfies ProjectFrontmatter),
    sections,
  };
}
