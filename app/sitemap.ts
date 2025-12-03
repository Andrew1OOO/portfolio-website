import { MetadataRoute } from "next";
import { getProjectSlugs } from "@/lib/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = "https://andrewdiab.com";
    const projectSlugs = await getProjectSlugs();

    const projects = projectSlugs.map((slug) => ({
        url: `${baseUrl}/projects/${slug}`,
        lastModified: new Date(),
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date(),
        },
        ...projects,
    ];
}
