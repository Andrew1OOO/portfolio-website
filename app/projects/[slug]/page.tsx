import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";

type Params = {
  slug: string;
};

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();

  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug).catch(() => null);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: `${project.title} · Andrew Diab`,
    description: project.summary,
  };
}

export default async function ProjectShowPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug).catch(() => null);

  if (!project) {
    notFound();
  }

  return (
    <main className="project-page">
      <div className="shell project-page__inner">
        <nav className="project-page__nav">
          <Link href="/#projects" className="project-page__back">
            ← Back to projects
          </Link>
        </nav>

        <header className="project-hero">
          <div className="project-hero__header">
            <span className="project-hero__role">{project.role}</span>
            <h1>{project.title}</h1>
          </div>
          <p className="project-hero__summary">{project.summary}</p>

          <dl className="project-hero__meta">
            <div>
              <dt>Timeframe</dt>
              <dd>{project.timeframe}</dd>
            </div>
            {project.location ? (
              <div>
                <dt>Location</dt>
                <dd>{project.location}</dd>
              </div>
            ) : null}
            <div>
              <dt>Stack</dt>
              <dd>{project.tech.join(" · ")}</dd>
            </div>
          </dl>

          {project.highlights.length > 0 ? (
            <ul className="project-hero__highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}

          {project.links.length > 0 ? (
            <div className="project-hero__links">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </header>

        <section className="project-content">
          {project.sections.map((section) => (
            <article key={section.heading} className="project-section">
              <h2>{section.heading}</h2>
              <div
                className="project-section__body"
                dangerouslySetInnerHTML={{ __html: section.html }}
              />
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
