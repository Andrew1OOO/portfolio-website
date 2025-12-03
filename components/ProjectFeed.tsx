"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { ProjectFrontmatter } from "@/lib/projects";

type ProjectFeedProps = {
    projects: ProjectFrontmatter[];
};

export function ProjectFeed({ projects }: ProjectFeedProps) {
    const [filter, setFilter] = useState<string>("All");

    // Extract unique tags for filter buttons, simplify to top-level categories if possible
    // For now, we'll define some manual categories based on common tags
    const categories = ["All", "Mobile", "Embedded", "Web", "AI/ML"];

    const filteredProjects = useMemo(() => {
        if (filter === "All") return projects;

        return projects.filter((project) => {
            // Map categories to exact tag matches to avoid false positives
            if (filter === "Mobile") {
                const mobileTags = ["SwiftUI", "Combine", "Core Data", "CloudKit", "MVVM", "iOS", "Swift", "Mobile"];
                return project.tags.some(tag => mobileTags.includes(tag));
            }
            if (filter === "Embedded") {
                const embeddedTags = ["STM32", "DMA", "SPI", "Embedded", "Hardware", "Audio"];
                return project.tags.some(tag => embeddedTags.includes(tag));
            }
            if (filter === "Web") {
                const webTags = ["React", "Next.js", "Web", "TypeScript", "JavaScript"];
                return project.tags.some(tag => webTags.includes(tag));
            }
            if (filter === "AI/ML") {
                const aiTags = ["AI", "ML", "Machine Learning", "Vision", "Python"];
                return project.tags.some(tag => aiTags.includes(tag));
            }
            return true;
        });
    }, [projects, filter]);

    return (
        <section className="section" id="projects" aria-labelledby="projects-heading">
            <div className="section__header">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                    <h2 className="section__title" id="projects-heading">
                        Projects
                    </h2>
                    <div className="project-item__tags" style={{ margin: 0 }}>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                style={{
                                    background: filter === cat ? "var(--accent)" : "var(--surface)",
                                    color: filter === cat ? "#0b1117" : "var(--muted)",
                                    border: "1px solid var(--line)",
                                    padding: "0.35rem 0.75rem",
                                    borderRadius: "6px",
                                    cursor: "pointer",
                                    fontSize: "0.85rem",
                                    fontWeight: 500,
                                    transition: "all 0.2s ease"
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <ul className="project-list">
                {filteredProjects.map((project) => (
                    <li className="project-item" key={project.slug}>
                        <div
                            className="project-item__visual"
                            aria-hidden="true"
                            style={project.thumbnail ? { backgroundImage: `url(${project.thumbnail})` } : undefined}
                        />
                        <div className="project-item__body">
                            <div className="project-item__meta">
                                <h3>{project.title}</h3>
                                <span>{project.timeframe}</span>
                            </div>
                            <p>{project.summary}</p>
                            <ul className="project-item__tags">
                                {project.tags.map((tag) => (
                                    <li key={tag}>{tag}</li>
                                ))}
                            </ul>
                            <div className="project-item__links">
                                <Link href={`/projects/${project.slug}`}>View project</Link>
                                {project.links.slice(0, 1).map((link) => (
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
                        </div>
                    </li>
                ))}
            </ul>

            {filteredProjects.length === 0 && (
                <p style={{ textAlign: "center", color: "var(--muted)", padding: "2rem" }}>
                    No projects found for this category.
                </p>
            )}
        </section>
    );
}
